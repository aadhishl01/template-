from bs4 import BeautifulSoup, Comment


def parse_html(html_content: str, url: str = "") -> BeautifulSoup:
    """
    Parse raw HTML markup into a BeautifulSoup object and clean out unwanted elements 
    such as scripts, inline styles, noscript tags, embedded frames, and HTML comments.
    """
    soup = BeautifulSoup(html_content, "html.parser")

    # Remove script, style, noscript, iframe, svg tags
    for element in soup(["script", "style", "noscript", "iframe", "svg"]):
        element.decompose()

    # Remove HTML comments
    for comment in soup.find_all(string=lambda text: isinstance(text, Comment)):
        comment.extract()

    return soup
