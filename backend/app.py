from pathlib import Path

from fastapi import BackgroundTasks, FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from backend.config import settings
from backend.jobs import job_manager
from backend.schemas import CrawlJobResponse, CrawlRequest, CrawlResults, PageData
from backend.security import validate_target_url
from scraper.crawler import start_crawl_task

# Ensure output storage directories exist
settings.create_dirs()

app = FastAPI(
    title="Web Scraper API",
    description="Asynchronous website crawler & scraper API",
    version="1.0.0"
)

# CORS Middleware setup
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.get_allowed_origins_list(),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health")
async def health_check():
    """Health check endpoint."""
    return {"status": "ok", "app": "Web Scraper System", "version": "1.0.0"}


@app.post("/api/crawl", response_model=CrawlJobResponse, status_code=status.HTTP_202_ACCEPTED)
async def create_crawl_job(request: CrawlRequest):
    """Initiate a new asynchronous web crawling and scraping background job."""
    try:
        validated_url = validate_target_url(request.url, allow_private_ips=request.allow_private_ips)
    except ValueError as ve:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(ve)
        )

    job = job_manager.create_job(validated_url)

    # Spawn background crawl task
    start_crawl_task(
        job_state=job,
        max_pages=request.max_pages,
        max_depth=request.max_depth,
        request_delay=request.request_delay,
        allow_subdomains=request.allow_subdomains
    )

    return CrawlJobResponse(
        job_id=job.job_id,
        status=job.status,
        target_url=job.target_url,
        created_at=job.created_at
    )


@app.get("/api/crawl/{job_id}", response_model=CrawlResults)
async def get_job_status(job_id: str):
    """Retrieve job metrics, status, and intermediate progress."""
    job = job_manager.get_job(job_id)
    if not job:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Job not found")
    return job.to_results()


@app.post("/api/crawl/{job_id}/cancel")
async def cancel_job(job_id: str):
    """Cancel a running crawl job."""
    success = job_manager.cancel_job(job_id)
    if not success:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Job cannot be cancelled or was not found")
    return {"status": "success", "message": f"Job {job_id} cancelled"}


@app.put("/api/crawl/{job_id}/pages/{page_index}")
async def update_page_content(job_id: str, page_index: int, updated_page: PageData):
    """Update and persist edited content for a specific scraped page."""
    success = job_manager.update_page(job_id, page_index, updated_page)
    if not success:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Job or page index not found")
    return {"status": "success", "message": f"Page {page_index} updated successfully"}


@app.get("/api/crawl/{job_id}/results", response_model=CrawlResults)
async def get_job_results(job_id: str):
    """Retrieve full crawl results including page text, headers, images, and links."""
    job = job_manager.get_job(job_id)
    if not job:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Job not found")
    return job.to_results()


@app.get("/api/crawl/{job_id}/download")
async def download_results(job_id: str):
    """Download crawl results as a formatted JSON file."""
    file_path = job_manager.save_job_results(job_id)
    if not file_path or not Path(file_path).exists():
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Crawl results file not found")
    
    return FileResponse(
        path=file_path,
        media_type="application/json",
        filename=f"crawl_{job_id}.json"
    )


# Mount static data directory for image access
if settings.DATA_DIR.exists():
    app.mount("/data", StaticFiles(directory=settings.DATA_DIR), name="data")

# Mount frontend directory for dashboard UI
if settings.FRONTEND_DIR.exists():
    app.mount("/", StaticFiles(directory=settings.FRONTEND_DIR, html=True), name="frontend")
