import pytest
from backend.security import is_private_or_reserved_ip, is_same_domain, is_valid_url_syntax, validate_target_url


def test_is_valid_url_syntax():
    assert is_valid_url_syntax("http://example.com") is True
    assert is_valid_url_syntax("https://example.com/path?arg=1") is True
    assert is_valid_url_syntax("ftp://example.com") is False
    assert is_valid_url_syntax("file:///etc/passwd") is False
    assert is_valid_url_syntax("not-a-url") is False


def test_is_private_or_reserved_ip():
    assert is_private_or_reserved_ip("127.0.0.1") is True
    assert is_private_or_reserved_ip("10.0.0.1") is True
    assert is_private_or_reserved_ip("192.168.1.1") is True
    assert is_private_or_reserved_ip("169.254.169.254") is True
    assert is_private_or_reserved_ip("8.8.8.8") is False


def test_validate_target_url_ssrf():
    with pytest.raises(ValueError, match="Invalid URL"):
        validate_target_url("ftp://example.com", allow_private_ips=False)

    with pytest.raises(ValueError, match="SSRF Protection"):
        validate_target_url("http://127.0.0.1:8000", allow_private_ips=False)

    with pytest.raises(ValueError, match="SSRF Protection"):
        validate_target_url("http://169.254.169.254/latest/meta-data/", allow_private_ips=False)

    assert validate_target_url("http://127.0.0.1:8000", allow_private_ips=True) == "http://127.0.0.1:8000"


def test_is_same_domain():
    assert is_same_domain("https://example.com/a", "https://example.com/b") is True
    assert is_same_domain("https://sub.example.com", "https://example.com", allow_subdomains=False) is False
    assert is_same_domain("https://sub.example.com", "https://example.com", allow_subdomains=True) is True
    assert is_same_domain("https://other.com", "https://example.com", allow_subdomains=True) is False
