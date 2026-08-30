from datetime import datetime
from typing import Any, Dict, List, Optional
from pydantic import BaseModel, Field, HttpUrl


class CrawlRequest(BaseModel):
    url: str = Field(..., description="Target URL to start crawling from")
    max_pages: Optional[int] = Field(None, ge=1, le=1000, description="Max pages to crawl")
    max_depth: Optional[int] = Field(None, ge=0, le=50, description="Max BFS crawl depth")
    request_delay: Optional[float] = Field(None, ge=0.0, le=10.0, description="Delay between requests in seconds")
    allow_subdomains: Optional[bool] = Field(None, description="Allow crawling subdomains of base host")
    allow_private_ips: Optional[bool] = Field(None, description="Allow crawling local host or private IP targets")


class CrawlJobResponse(BaseModel):
    job_id: str
    status: str
    target_url: str
    created_at: str


class CrawlMetrics(BaseModel):
    pages_scraped: int = 0
    pages_queued: int = 0
    images_downloaded: int = 0
    links_found: int = 0
    errors_count: int = 0
    duration_seconds: float = 0.0


class HeadingItem(BaseModel):
    level: int
    text: str


class TableData(BaseModel):
    headers: List[str] = Field(default_factory=list)
    rows: List[List[str]] = Field(default_factory=list)


class LinkItem(BaseModel):
    url: str
    text: str
    is_external: bool = False


class ImageItem(BaseModel):
    src: str
    alt: str = ""
    local_path: Optional[str] = None
    size_bytes: Optional[int] = None


class DocumentItem(BaseModel):
    url: str
    filename: str
    extension: str
    text: str = ""


class ContentBlock(BaseModel):
    block_type: str  # heading, paragraph, image, table, document
    text: str = ""
    level: Optional[int] = None
    src: Optional[str] = None
    alt: Optional[str] = None
    local_path: Optional[str] = None
    size_bytes: Optional[int] = None
    url: Optional[str] = None
    filename: Optional[str] = None
    extension: Optional[str] = None
    headers: List[str] = Field(default_factory=list)
    rows: List[List[str]] = Field(default_factory=list)


class PageData(BaseModel):
    url: str
    status_code: int
    title: str = ""
    meta_description: str = ""
    content_blocks: List[ContentBlock] = Field(default_factory=list)
    headings: List[HeadingItem] = Field(default_factory=list)
    paragraphs: List[str] = Field(default_factory=list)
    links: List[LinkItem] = Field(default_factory=list)
    images: List[ImageItem] = Field(default_factory=list)
    documents: List[DocumentItem] = Field(default_factory=list)
    tables: List[TableData] = Field(default_factory=list)
    scraped_at: str = Field(default_factory=lambda: datetime.utcnow().isoformat())


class CrawlErrorItem(BaseModel):
    url: str
    error: str
    timestamp: str = Field(default_factory=lambda: datetime.utcnow().isoformat())


class CrawlResults(BaseModel):
    job_id: str
    target_url: str
    status: str
    metrics: CrawlMetrics
    pages: List[PageData] = Field(default_factory=list)
    errors: List[CrawlErrorItem] = Field(default_factory=list)
