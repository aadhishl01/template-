# Web Scrapper — Premium Website Crawler & Scraper

An asynchronous, production-quality, ethical website crawler and HTML scraper. Built using Python 3.12+, FastAPI, HTTPX, BeautifulSoup4, and Pillow, with a responsive Vanilla HTML5/CSS3/JS frontend dashboard.

---

## Table of Contents
1. [Project Overview](#project-overview)
2. [Features](#features)
3. [Architecture](#architecture)
4. [Tech Stack](#tech-stack)
5. [Folder Structure](#folder-structure)
6. [Security & SSRF Protection](#security--ssrf-protection)
7. [Installation & Setup](#installation--setup)
8. [Running the Application](#running-the-application)
9. [API Documentation](#api-documentation)
10. [Ethical Crawling Policy](#ethical-crawling-policy)
11. [Testing](#testing)
12. [Troubleshooting & Limits](#troubleshooting--limits)
13. [Future Extensions](#future-extensions)

---

## Project Overview
Web Scrapper is designed to crawl a target website recursively and extract structured content from public pages. The system schedules jobs in the background, parses raw markup safely, streams media files to enforce download protections, and provides real-time progress updates to the UI client.

---

## Features
- **Asynchronous Crawling:** Multi-worker crawling utilizing `asyncio.Semaphore` bounds.
- **Robust Extraction:** Gathers metadata, paragraphs text, headings outline (H1-H6), anchor hyperlinks (absolute & relative), picture nodes, and HTML tables (thead/tbody parsing).
- **Image Downloader:** Streams downloads to enforce maximum size limits, generates safe file names via SHA-256 (preventing path traversal), and uses Pillow to validate raster headers.
- **Deduplication:** Prevents repeated processing of identical URLs or duplicate image assets.
- **Real-time Stats:** Polling routes feed progress updates to the UI, detailing pages scraped, images saved, link counts, and crawl errors.
- **Ethical Measures:** Reads and caches robots.txt rules per domain, respects disallow paths, and throttles requests.
- **SSRF Shields:** Resolves target domains via DNS *prior* to connections to check and reject private/internal subnets (covering loopbacks, local networks, AWS metadata, etc.).

---

## Architecture
```
                USER
                  │
                  ▼
           HTML FRONTEND
                  │
                  │ POST /api/crawl
                  ▼
            FASTAPI SERVER
                  │
                  ▼
              JOB MANAGER
                  │
                  ▼
               CRAWLER
                  │
                  ▼
                HTTPX
                  │
                  ▼
             HTML PARSER
                  │
                  ▼
              EXTRACTOR
         ┌────────┼─────────┐
         ▼        ▼         ▼
       Text     Links     Images
         │        │         │
         │        │         ▼
         │        │      Downloader
         │        │         │
         └────────┴─────────┘
                  │
                  ▼
            JSON RESULT
                  │
                  ▼
             FRONTEND UI
```

---

## Tech Stack
- **Backend:** Python 3.12+, FastAPI, Uvicorn, HTTPX (Asynchronous HTTP client), BeautifulSoup4, Pillow (Image Processing), Pydantic v2 (Validation & Settings).
- **Frontend:** HTML5, Vanilla CSS3 (Custom light/dark variables and glassmorphism), Vanilla JavaScript ES6 (Asynchronous Fetch & DOM Rendering).
- **Testing:** Pytest, Pytest-asyncio.

---

## Folder Structure
```
web-scraper/
│
├── scraper/
│   ├── __init__.py      # Package init
│   ├── crawler.py       # BFS crawler engine and connection pooler
│   ├── parser.py        # BeautifulSoup markup cleaner
│   ├── extractor.py     # Structural content text, headings, tables, links, images miner
│   └── downloader.py    # Image streaming, Pillow validator, safe storage manager
│
├── backend/
│   ├── __init__.py      # Package init
│   ├── app.py           # FastAPI server routes and static mounts
│   ├── config.py        # Central configuration (dotenv settings)
│   ├── schemas.py       # Pydantic schema validation structures
│   ├── jobs.py          # Background JobManager state registry
│   └── security.py      # URL syntax, subdomains, DNS resolutions, and SSRF guards
│
├── data/                # Data storage (local git-ignored)
│   ├── images/          # Scraped images stored under unique job folders
│   ├── output/          # Persisted crawl results (.json)
│   └── logs/            # App server and worker logging files
│
├── frontend/            # Static assets
│   ├── index.html       # Scraper interface
│   ├── style.css        # Glassmorphic layout styles
│   └── app.js           # API polling and data rendering controller
│
├── tests/               # Automated unit tests
│   ├── fixtures/        # Mock offline HTML testing templates
│   ├── conftest.py      # Pytest HTTP server daemon and mock configurations
│   ├── test_crawler.py
│   ├── test_parser.py
│   ├── test_extractor.py
│   ├── test_downloader.py
│   ├── test_security.py
│   └── test_api.py
│
├── main.py              # Server run script
├── requirements.txt     # Python dependencies list
├── .env.example         # Template config environment file
├── .env                 # Active local environment variables file
├── .gitignore           # Git ignore exclusions file
├── pyproject.toml       # Pytest and project tools file
└── README.md            # Detailed documentation file
```

---

## Security & SSRF Protection
To prevent server-side request forgery (SSRF) and security leaks, the system implements a strict defense-in-depth model:
1. **Syntax Checks:** Only `http` and `https` schemas are permitted. Internal schemas like `file://` or `ftp://` are immediately rejected.
2. **DNS Validation:** Hostnames are resolved to IP addresses via `socket.getaddrinfo` *before* hitting the network.
3. **Private IP Rejection:** IP addresses are evaluated against standard private/reserved lists using the python `ipaddress` library:
   - Loopback (`127.0.0.0/8`, `::1`)
   - Link-Local (`169.254.0.0/16`, including AWS/GCP cloud metadata targets)
   - Private subnets (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `fc00::/7`, `fe80::/10`)
   - Unspecified (`0.0.0.0`, `::`), multicast (`224.0.0.0/4`), and reserved classes.
4. **Redirect Scans:** HTTP redirects are followed safely by re-evaluating the final target URL and DNS IP after each hop, ensuring that redirects cannot bypass domain scoping or SSRF rules.

---

## Installation & Setup

### 1. Clone the repository and navigate to the folder
```bash
git clone <repository_url>
cd web-scraper
```

### 2. Set up virtual environment
**On Windows:**
```powershell
python -m venv .venv
.venv\Scripts\activate
```
**On Linux / macOS:**
```bash
python3 -m venv .venv
source .venv/bin/activate
```

### 3. Install dependencies
```bash
pip install --upgrade pip
pip install -r requirements.txt
```

### 4. Configure Environment Variables
Copy `.env.example` to `.env` and adjust settings:
```bash
cp .env.example .env
```

---

## Running the Application
To run the server locally:
```bash
python main.py
```
After starting the server, open your web browser and navigate to:
**[http://127.0.0.1:8000](http://127.0.0.1:8000)**

---

## API Documentation
Once the server is running, the interactive Swagger docs are available at:
**[http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)**

### Endpoints:
- `GET /api/health` — Check server health.
- `POST /api/crawl` — Starts a crawl job.
  - Body: `{"url": "https://example.com"}`
  - Response: `{"job_id": "<uuid4>", "status": "queued"}`
- `GET /api/crawl/{job_id}` — Polls job status and crawl metrics.
- `POST /api/crawl/{job_id}/cancel` — Cancels a running crawl job.
- `GET /api/crawl/{job_id}/results` — Retrieves scraped pages and errors structure.
- `GET /api/crawl/{job_id}/download` — Downloads the results as a `crawl_<job_id>.json` file.

---

## Ethical Crawling Policy
- **Robots.txt compliance:** Automatically requests and caches rules, checking path permissions.
- **Request delays:** Throttles connection queries using `REQUEST_DELAY` (defaults to `1.0` seconds).
- **Concurrency control:** Limits parallel threads using `MAX_CONCURRENCY` (defaults to `5`).

---

## Testing
Run the automated test suite using `pytest`:
```bash
pytest -v
```
All tests are offline and execute against a local background server fixture, validating:
- SSRF protections & URL normalization.
- Parser script filtering & tag stripping.
- Extractor text cleanings, links classifications, and table structures.
- Downloader file sizes checks, Pillow raster format validations, and path traversal overrides.
- Crawler BFS depth levels, robots.txt exclusions, and page bounds.
- FastAPI REST request cycles, status polling, and download headers.

---

## Troubleshooting & Limits
- **Static files not loading:** Ensure that the server is started from the project root directory where the `frontend` folder is located.
- **SSRF Blocked errors:** Running crawls against local addresses like `http://127.0.0.1/` will be rejected by design. For testing purposes, run the test suite `pytest` which mocks this filter automatically.
- **Response limits:** Maximum single page body size is capped by `MAX_RESPONSE_SIZE` (default 50MB) and images by `MAX_IMAGE_SIZE` (default 10MB) to prevent buffer overflows or memory exhaustion.

---

## Future Extensions
- **Databases:** Migrate the in-memory `JobState` to Postgres or SQLite.
- **Task Queues:** Switch the async background runner to Celery and Redis.
- **Advanced Rendering:** Optionally trigger Playwright for JS-heavy web pages.
- **Sitemap Indexing:** Integrate Sitemap XML parsing for discovery source links.
