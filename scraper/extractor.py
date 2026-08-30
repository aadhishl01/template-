from pathlib import Path
from typing import List, Tuple
from urllib.parse import urljoin, urlparse

from bs4 import BeautifulSoup
from backend.schemas import ContentBlock, DocumentItem, HeadingItem, ImageItem, LinkItem, PageData, TableData
from backend.security import is_same_domain

DOC_EXTENSIONS = {".pdf", ".doc", ".docx", ".xls", ".xlsx", ".ppt", ".pptx", ".zip", ".rar", ".csv", ".txt", ".json", ".xml"}


def extract_page_data(soup: BeautifulSoup, page_url: str, status_code: int = 200) -> PageData:
    """
    Extract structured content from BeautifulSoup instance including title, meta description,
    headings outline, paragraphs text, links, documents, image nodes, tables, and a sequential
    DOM content stream mirroring the original page sequence.
    """
    # 1. Page Title
    title = ""
    if soup.title and soup.title.string:
        title = soup.title.string.strip()

    # 2. Meta Description
    meta_desc = ""
    meta_node = soup.find("meta", attrs={"name": "description"}) or soup.find("meta", attrs={"property": "og:description"})
    if meta_node and meta_node.get("content"):
        meta_desc = str(meta_node.get("content")).strip()

    # 3. Headings Outline (h1 - h6)
    headings: List[HeadingItem] = []
    for tag in soup.find_all(["h1", "h2", "h3", "h4", "h5", "h6"]):
        text = tag.get_text(separator=" ", strip=True)
        if text:
            try:
                level = int(tag.name[1])
                headings.append(HeadingItem(level=level, text=text))
            except (ValueError, IndexError):
                pass

    # 4. Paragraphs Text
    paragraphs: List[str] = []
    for p in soup.find_all("p"):
        text = p.get_text(separator=" ", strip=True)
        if text and len(text) > 3:
            paragraphs.append(text)

    # 5. Hyperlinks & Documents Extraction
    links: List[LinkItem] = []
    documents: List[DocumentItem] = []
    seen_urls = set()
    seen_docs = set()

    for a in soup.find_all("a", href=True):
        raw_href = a["href"].strip()
        if not raw_href or raw_href.startswith(("#", "javascript:", "mailto:", "tel:")):
            continue
        
        abs_url = urljoin(page_url, raw_href)
        abs_url = abs_url.split("#")[0]
        if not abs_url:
            continue

        link_text = a.get_text(separator=" ", strip=True)
        path = urlparse(abs_url).path
        ext = Path(path).suffix.lower()

        if ext in DOC_EXTENSIONS:
            if abs_url not in seen_docs:
                seen_docs.add(abs_url)
                filename = Path(path).name or f"document{ext}"
                documents.append(DocumentItem(
                    url=abs_url,
                    filename=filename,
                    extension=ext,
                    text=link_text or filename
                ))
        
        if abs_url not in seen_urls:
            seen_urls.add(abs_url)
            is_ext = not is_same_domain(abs_url, page_url, allow_subdomains=True)
            links.append(LinkItem(url=abs_url, text=link_text, is_external=is_ext))

    # 6. Images
    images: List[ImageItem] = []
    seen_img_src = set()
    for img in soup.find_all("img"):
        src = img.get("src") or img.get("data-src")
        if not src:
            continue
        src = src.strip()
        if src.startswith("data:"):
            continue
            
        abs_src = urljoin(page_url, src)
        if abs_src in seen_img_src:
            continue
        seen_img_src.add(abs_src)
        
        alt = img.get("alt", "").strip()
        images.append(ImageItem(src=abs_src, alt=alt))

def parse_table_element(table_elem) -> TableData:
    """Extract headers and row data robustly from any HTML table element."""
    headers = []
    rows = []
    
    all_trs = table_elem.find_all("tr")
    if not all_trs:
        return TableData(headers=[], rows=[])

    for idx, tr in enumerate(all_trs):
        cells = [cell.get_text(separator=" ", strip=True) for cell in tr.find_all(["th", "td"])]
        if not cells or not any(cells):
            continue
            
        is_header_row = False
        if tr.parent and tr.parent.name == "thead":
            is_header_row = True
        elif tr.find("th") and idx == 0:
            is_header_row = True
        elif idx == 0 and not headers and len(all_trs) > 1:
            is_header_row = True

        if is_header_row and not headers:
            headers = cells
        else:
            rows.append(cells)

    if not headers and rows and len(rows) > 1:
        headers = rows.pop(0)

    return TableData(headers=headers, rows=rows)


def extract_page_data(soup: BeautifulSoup, page_url: str, status_code: int = 200) -> PageData:
    """
    Extract structured content from BeautifulSoup instance including title, meta description,
    headings outline, paragraphs text, links, documents, image nodes, tables, and a sequential
    DOM content stream mirroring the original page sequence.
    """
    # 1. Page Title
    title = ""
    if soup.title and soup.title.string:
        title = soup.title.string.strip()

    # 2. Meta Description
    meta_desc = ""
    meta_node = soup.find("meta", attrs={"name": "description"}) or soup.find("meta", attrs={"property": "og:description"})
    if meta_node and meta_node.get("content"):
        meta_desc = str(meta_node.get("content")).strip()

    # 3. Headings Outline (h1 - h6)
    headings: List[HeadingItem] = []
    for tag in soup.find_all(["h1", "h2", "h3", "h4", "h5", "h6"]):
        text = tag.get_text(separator=" ", strip=True)
        if text:
            try:
                level = int(tag.name[1])
                headings.append(HeadingItem(level=level, text=text))
            except (ValueError, IndexError):
                pass

    # 4. Paragraphs Text
    paragraphs: List[str] = []
    for p in soup.find_all("p"):
        text = p.get_text(separator=" ", strip=True)
        if text and len(text) > 3:
            paragraphs.append(text)

    # 5. Hyperlinks & Documents Extraction
    links: List[LinkItem] = []
    documents: List[DocumentItem] = []
    seen_urls = set()
    seen_docs = set()

    for a in soup.find_all("a", href=True):
        raw_href = a["href"].strip()
        if not raw_href or raw_href.startswith(("#", "javascript:", "mailto:", "tel:")):
            continue
        
        abs_url = urljoin(page_url, raw_href)
        abs_url = abs_url.split("#")[0]
        if not abs_url:
            continue

        link_text = a.get_text(separator=" ", strip=True)
        path = urlparse(abs_url).path
        ext = Path(path).suffix.lower()

        if ext in DOC_EXTENSIONS:
            if abs_url not in seen_docs:
                seen_docs.add(abs_url)
                filename = Path(path).name or f"document{ext}"
                documents.append(DocumentItem(
                    url=abs_url,
                    filename=filename,
                    extension=ext,
                    text=link_text or filename
                ))
        
        if abs_url not in seen_urls:
            seen_urls.add(abs_url)
            is_ext = not is_same_domain(abs_url, page_url, allow_subdomains=True)
            links.append(LinkItem(url=abs_url, text=link_text, is_external=is_ext))

    # 6. Images
    images: List[ImageItem] = []
    seen_img_src = set()
    for img in soup.find_all("img"):
        src = img.get("src") or img.get("data-src")
        if not src:
            continue
        src = src.strip()
        if src.startswith("data:"):
            continue
            
        abs_src = urljoin(page_url, src)
        if abs_src in seen_img_src:
            continue
        seen_img_src.add(abs_src)
        
        alt = img.get("alt", "").strip()
        images.append(ImageItem(src=abs_src, alt=alt))

    # 7. HTML Tables
    tables: List[TableData] = []
    for table in soup.find_all("table"):
        table_data = parse_table_element(table)
        if table_data.headers or table_data.rows:
            tables.append(table_data)

    # 8. Sequential DOM Content Stream (Document Order)
    content_blocks: List[ContentBlock] = []
    body_node = soup.body or soup

    for elem in body_node.find_all(["h1", "h2", "h3", "h4", "h5", "h6", "p", "img", "table", "a"]):
        # Skip elements inside tables when processing non-tables
        if elem.name != "table" and elem.find_parent("table"):
            continue

        tag_name = elem.name
        if tag_name in ("h1", "h2", "h3", "h4", "h5", "h6"):
            txt = elem.get_text(separator=" ", strip=True)
            if txt:
                level = int(tag_name[1])
                content_blocks.append(ContentBlock(block_type="heading", level=level, text=txt))

        elif tag_name == "p":
            txt = elem.get_text(separator=" ", strip=True)
            if txt and len(txt) > 2:
                content_blocks.append(ContentBlock(block_type="paragraph", text=txt))

        elif tag_name == "img":
            src = elem.get("src") or elem.get("data-src")
            if src and not src.startswith("data:"):
                abs_src = urljoin(page_url, src.strip())
                alt = elem.get("alt", "").strip()
                content_blocks.append(ContentBlock(block_type="image", src=abs_src, alt=alt))

        elif tag_name == "table":
            tbl_data = parse_table_element(elem)
            if tbl_data.headers or tbl_data.rows:
                content_blocks.append(ContentBlock(
                    block_type="table",
                    headers=tbl_data.headers,
                    rows=tbl_data.rows
                ))

        elif tag_name == "a":
            href = elem.get("href", "").strip()
            if href and not href.startswith(("#", "javascript:", "mailto:", "tel:")):
                abs_url = urljoin(page_url, href).split("#")[0]
                ext = Path(urlparse(abs_url).path).suffix.lower()
                if ext in DOC_EXTENSIONS:
                    filename = Path(urlparse(abs_url).path).name or f"document{ext}"
                    content_blocks.append(ContentBlock(
                        block_type="document",
                        url=abs_url,
                        filename=filename,
                        extension=ext,
                        text=elem.get_text(separator=" ", strip=True) or filename
                    ))

    return PageData(
        url=page_url,
        status_code=status_code,
        title=title,
        meta_description=meta_desc,
        content_blocks=content_blocks,
        headings=headings,
        paragraphs=paragraphs,
        links=links,
        images=images,
        documents=documents,
        tables=tables
    )
