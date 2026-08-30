import ipaddress
import socket
from urllib.parse import urlparse


def is_valid_url_syntax(url: str) -> bool:
    """Validate that the URL has an http or https scheme and a valid host."""
    try:
        parsed = urlparse(url)
        return parsed.scheme in ("http", "https") and bool(parsed.netloc)
    except Exception:
        return False


def is_private_or_reserved_ip(ip_str: str) -> bool:
    """Check if an IP string corresponds to a private, loopback, link-local, or reserved subnet."""
    try:
        ip = ipaddress.ip_address(ip_str)
        return (
            ip.is_private
            or ip.is_loopback
            or ip.is_link_local
            or ip.is_multicast
            or ip.is_reserved
            or ip.is_unspecified
        )
    except ValueError:
        return True


def validate_target_url(url: str, allow_private_ips: bool = None) -> str:
    """
    Validate target URL syntax and perform DNS resolution to block SSRF attempts targeting
    private or reserved subnets, unless allow_private_ips is enabled. Returns normalized URL string or raises ValueError.
    """
    if not is_valid_url_syntax(url):
        raise ValueError("Invalid URL: must start with http:// or https:// and contain a valid domain.")

    parsed = urlparse(url)
    hostname = parsed.hostname
    if not hostname:
        raise ValueError("Invalid URL: missing hostname.")

    from backend.config import settings
    should_allow_private = allow_private_ips if allow_private_ips is not None else settings.ALLOW_PRIVATE_IPS

    if should_allow_private:
        return url

    # Check for direct IP address input
    try:
        ip = ipaddress.ip_address(hostname)
        if is_private_or_reserved_ip(str(ip)):
            raise ValueError(f"SSRF Protection: Direct access to private/reserved IP {hostname} is blocked.")
        return url
    except ValueError as val_err:
        if "SSRF Protection" in str(val_err):
            raise val_err
        # Hostname is a domain name, proceed to DNS resolution

    # Resolve domain via DNS and check IP targets
    try:
        addresses = socket.getaddrinfo(hostname, None)
        resolved_ips = set()
        for family, socktype, proto, canonname, sockaddr in addresses:
            ip_str = sockaddr[0]
            resolved_ips.add(ip_str)
            if is_private_or_reserved_ip(ip_str):
                raise ValueError(f"SSRF Protection: Domain {hostname} resolves to restricted IP {ip_str}.")
    except socket.gaierror:
        raise ValueError(f"DNS Resolution Failed: Unable to resolve hostname '{hostname}'.")

    return url


def is_same_domain(target_url: str, base_url: str, allow_subdomains: bool = False) -> bool:
    """Check if target_url belongs to the same domain (or subdomain if allowed) as base_url."""
    try:
        target_host = urlparse(target_url).hostname or ""
        base_host = urlparse(base_url).hostname or ""

        target_host = target_host.lower()
        base_host = base_host.lower()

        if target_host == base_host:
            return True

        if allow_subdomains:
            return target_host.endswith("." + base_host)

        return False
    except Exception:
        return False
