from bs4 import BeautifulSoup
from scraper.extractor import extract_page_data


def test_extract_page_data():
    raw_html = """
    <html>
    <head>
        <title>Sample Web Page</title>
        <meta name="description" content="Sample meta description text.">
    </head>
    <body>
        <h1>Main Title</h1>
        <h2>Subheading</h2>
        <p>Paragraph text content goes here.</p>
        <a href="/internal-page">Internal Link</a>
        <a href="https://external.org">External Link</a>
        <a href="/files/brochure.pdf">Download Brochure PDF</a>
        <img src="logo.png" alt="Company Logo">
        <table>
            <thead>
                <tr><th>Header A</th><th>Header B</th></tr>
            </thead>
            <tbody>
                <tr><td>Value 1</td><td>Value 2</td></tr>
            </tbody>
        </table>
    </body>
    </html>
    """
    soup = BeautifulSoup(raw_html, "html.parser")
    page_data = extract_page_data(soup, "https://example.com")

    assert page_data.title == "Sample Web Page"
    assert page_data.meta_description == "Sample meta description text."
    assert len(page_data.headings) == 2
    assert page_data.headings[0].level == 1
    assert page_data.headings[0].text == "Main Title"
    assert len(page_data.paragraphs) == 1

    assert len(page_data.links) == 3
    assert page_data.links[0].url == "https://example.com/internal-page"
    assert page_data.links[0].is_external is False
    assert page_data.links[1].is_external is True

    assert len(page_data.documents) == 1
    assert page_data.documents[0].url == "https://example.com/files/brochure.pdf"
    assert page_data.documents[0].filename == "brochure.pdf"
    assert page_data.documents[0].extension == ".pdf"

    assert len(page_data.images) == 1
    assert page_data.images[0].src == "https://example.com/logo.png"

    assert len(page_data.tables) == 1
    assert page_data.tables[0].headers == ["Header A", "Header B"]
    assert page_data.tables[0].rows == [["Value 1", "Value 2"]]
