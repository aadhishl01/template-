import asyncio
import json
import uuid
from datetime import datetime
from typing import Dict, List, Optional

from backend.config import settings
from backend.schemas import CrawlErrorItem, CrawlMetrics, CrawlResults, PageData


class JobState:
    def __init__(self, job_id: str, target_url: str):
        self.job_id = job_id
        self.target_url = target_url
        self.status = "queued"  # queued, crawling, completed, failed, cancelled
        self.created_at = datetime.utcnow().isoformat()
        self.start_time: Optional[float] = None
        self.end_time: Optional[float] = None

        self.metrics = CrawlMetrics()
        self.pages: List[PageData] = []
        self.errors: List[CrawlErrorItem] = []

        self.cancel_event = asyncio.Event()

    def update_metrics(self) -> None:
        if self.start_time:
            end = self.end_time or asyncio.get_event_loop().time()
            self.metrics.duration_seconds = round(end - self.start_time, 2)
        self.metrics.pages_scraped = len(self.pages)
        self.metrics.errors_count = len(self.errors)

    def to_results(self) -> CrawlResults:
        self.update_metrics()
        return CrawlResults(
            job_id=self.job_id,
            target_url=self.target_url,
            status=self.status,
            metrics=self.metrics,
            pages=self.pages,
            errors=self.errors
        )


class JobManager:
    def __init__(self):
        self._jobs: Dict[str, JobState] = {}

    def create_job(self, target_url: str) -> JobState:
        job_id = str(uuid.uuid4())
        job = JobState(job_id, target_url)
        self._jobs[job_id] = job
        return job

    def get_job(self, job_id: str) -> Optional[JobState]:
        return self._jobs.get(job_id)

    def cancel_job(self, job_id: str) -> bool:
        job = self.get_job(job_id)
        if job and job.status in ("queued", "crawling"):
            job.status = "cancelled"
            job.cancel_event.set()
            job.update_metrics()
            return True
        return False

    def save_job_results(self, job_id: str) -> Optional[str]:
        job = self.get_job(job_id)
        if not job:
            return None

        settings.create_dirs()
        results = job.to_results()
        file_path = settings.OUTPUT_DIR / f"crawl_{job_id}.json"
        
        with open(file_path, "w", encoding="utf-8") as f:
            json.dump(results.model_dump(), f, indent=2, ensure_ascii=False)

        return str(file_path)


    def update_page(self, job_id: str, page_index: int, updated_page: PageData) -> bool:
        job = self.get_job(job_id)
        if not job or page_index < 0 or page_index >= len(job.pages):
            return False

        job.pages[page_index] = updated_page
        job.update_metrics()
        self.save_job_results(job_id)
        return True


job_manager = JobManager()
