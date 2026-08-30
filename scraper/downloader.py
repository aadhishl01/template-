import hashlib
import io
from pathlib import Path
from typing import Optional, Tuple

import httpx
from PIL import Image

from backend.config import settings


async def download_and_validate_image(
    client: httpx.AsyncClient,
    image_url: str,
    output_dir: Path
) -> Tuple[Optional[str], Optional[int]]:
    """
    Stream download image, enforce max image byte limit, validate raster format via Pillow,
    and save to safe SHA-256 named file in output_dir.
    Returns (local_relative_path, size_bytes) or (None, None).
    """
    try:
        response = await client.get(image_url, follow_redirects=True)
        if response.status_code != 200:
            return None, None

        content_length = response.headers.get("content-length")
        if content_length and int(content_length) > settings.MAX_IMAGE_SIZE:
            return None, None

        image_data = bytearray()
        async for chunk in response.aiter_bytes(chunk_size=8192):
            image_data.extend(chunk)
            if len(image_data) > settings.MAX_IMAGE_SIZE:
                return None, None

        if not image_data:
            return None, None

        # Pillow validation
        try:
            img = Image.open(io.BytesIO(image_data))
            img.verify()
            format_ext = (img.format or "jpg").lower()
            if format_ext == "jpeg":
                format_ext = "jpg"
        except Exception:
            return None, None

        # Generate safe SHA-256 filename
        sha256_name = hashlib.sha256(image_url.encode("utf-8")).hexdigest()
        filename = f"{sha256_name}.{format_ext}"
        
        output_dir.mkdir(parents=True, exist_ok=True)
        file_path = output_dir / filename

        with open(file_path, "wb") as f:
            f.write(image_data)

        # Return relative path and size
        return str(file_path.relative_to(settings.BASE_DIR)), len(image_data)

    except Exception:
        return None, None
