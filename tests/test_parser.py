from scraper.parser import parse_html


def test_parse_html_strips_unwanted_tags():
    raw_html = """
    <!DOCTYPE html>
    <html>
    <head>
        <title>Test Page</title>
        <style> body { color: red; } </style>
        <script> alert("xss"); </script>
    </head>
    <body>
        <!-- This is a comment -->
        <h1>Heading 1</h1>
        <p>Hello World</p>
        <iframe></iframe>
    </body>
    </html>
    """
    soup = parse_html(raw_html)

    assert soup.find("script") is None
    assert soup.find("style") is None
    assert soup.find("iframe") is None
    assert soup.find("h1").get_text() == "Heading 1"
    assert soup.find("p").get_text() == "Hello World"
