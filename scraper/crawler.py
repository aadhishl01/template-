import asyncio
import time
from collections import deque
from typing import Optional
from urllib.parse import urljoin, urlparse
from urllib.robotparser import RobotFileParser

import httpx

from backend.config import settings
from backend.jobs import JobState, job_manager
from backend.schemas import CrawlErrorItem
from backend.security import is_same_domain, validate_target_url
from scraper.downloader import download_and_validate_image
from scraper.extractor import extract_page_data
from scraper.parser import parse_html


class Crawler:
    def __init__(
        self,
        job_state: JobState,
        max_pages: int = None,
        max_depth: int = None,
        request_delay: float = None,
        allow_subdomains: bool = None
    ):
        self.job = job_state
        self.max_pages = max_pages or settings.MAX_PAGES
        self.max_depth = max_depth if max_depth is not None else settings.MAX_DEPTH
        self.request_delay = request_delay if request_delay is not None else settings.REQUEST_DELAY
        self.allow_subdomains = allow_subdomains if allow_subdomains is not None else settings.ALLOW_SUBDOMAINS

        self.visited = set()
        self.queue = deque([(job_state.target_url, 0)])
        self.robots_parsers = {}
        self.semaphore = asyncio.Semaphore(settings.MAX_CONCURRENCY)

    async def fetch_robots_txt(self, client: httpx.AsyncClient, base_url: str) -> Optional[RobotFileParser]:
        parsed = urlparse(base_url)
        host_key = f"{parsed.scheme}://{parsed.netloc}"
        
        if host_key in self.robots_parsers:
            return self.robots_parsers[host_key]

        robots_url = f"{host_key}/robots.txt"
        rfp = RobotFileParser()
        try:
            resp = await client.get(robots_url, timeout=5.0)
            if resp.status_code == 200:
                rfp.parse(resp.text.splitlines())
            else:
                rfp.allow_all = True
        except Exception:
            rfp.allow_all = True

        self.robots_parsers[host_key] = rfp
        return rfp

    async def can_fetch(self, client: httpx.AsyncClient, url: str) -> bool:
        try:
            rfp = await self.fetch_robots_txt(client, url)
            user_agent = "WebScraperBot/1.0"
            return rfp.can_fetch(user_agent, url)
        except Exception:
            return True

    async def run(self) -> None:
        self.job.status = "crawling"
        self.job.start_time = time.time()
        job_img_dir = settings.IMAGES_DIR / self.job.job_id

        headers = {
            "User-Agent": "WebScraperBot/1.0 (+http://webscraper.local)"
        }

        async with httpx.AsyncClient(
            headers=headers,
            timeout=settings.REQUEST_TIMEOUT,
            follow_redirects=True
        ) as client:
            while self.queue and len(self.job.pages) < self.max_pages:
                if self.job.cancel_event.is_set():
                    self.job.status = "cancelled"
                    break

                url, depth = self.queue.popleft()
                
                # Strip fragments
                url = url.split("#")[0].strip()
                if not url or url in self.visited or depth > self.max_depth:
                    continue

                self.visited.add(url)

                # SSRF & Domain Validation
                try:
                    validate_target_url(url)
                except ValueError as ve:
                    self.job.errors.append(CrawlErrorItem(url=url, error=str(ve)))
                    continue

                if not is_same_domain(url, self.job.target_url, self.allow_subdomains):
                    continue

                # Check robots.txt
                allowed = await self.can_fetch(client, url)
                if not allowed:
                    self.job.errors.append(CrawlErrorItem(url=url, error="Disallowed by robots.txt"))
                    continue

                # Throttle delay
                if self.request_delay > 0:
                    await asyncio.sleep(self.request_delay)

                async with self.semaphore:
                    try:
                        resp = await client.get(url)
                        if resp.status_code >= 400:
                            self.job.errors.append(CrawlErrorItem(url=url, error=f"HTTP {resp.status_code}"))
                            continue

                        content_type = resp.headers.get("content-type", "")
                        if "text/html" not in content_type:
                            continue

                        html_text = resp.text
                        soup = parse_html(html_text, url)
                        page_data = extract_page_data(soup, url, resp.status_code)

                        # Download images
                        for img_item in page_data.images:
                            if self.job.cancel_event.is_set():
                                break
                            local_path, size_bytes = await download_and_validate_image(client, img_item.src, job_img_dir)
                            if local_path:
                                img_item.local_path = local_path
                                img_item.size_bytes = size_bytes
                                self.job.metrics.images_downloaded += 1

                        self.job.pages.append(page_data)
                        self.job.metrics.links_found += len(page_data.links)

                        # Add new internal links to BFS queue
                        for link in page_data.links:
                            if not link.is_external and link.url not in self.visited:
                                self.queue.append((link.url, depth + 1))

                        self.job.metrics.pages_queued = len(self.queue)
                        self.job.update_metrics()

                    except Exception as exc:
                        self.job.errors.append(CrawlErrorItem(url=url, error=str(exc)))

        if self.job.status == "crawling":
            self.job.status = "completed"

        self.job.end_time = time.time()
        self.job.update_metrics()
        job_manager.save_job_results(self.job.job_id)


def start_crawl_task(
    job_state: JobState,
    max_pages: int = None,
    max_depth: int = None,
    request_delay: float = None,
    allow_subdomains: bool = None
) -> asyncio.Task:
    crawler = Crawler(job_state, max_pages, max_depth, request_delay, allow_subdomains)
    return asyncio.create_task(crawler.run())
