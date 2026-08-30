def test_health_endpoint(client):
    response = client.get("/api/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "ok"
    assert "version" in data


def test_create_crawl_job_ssrf_error(client):
    response = client.post("/api/crawl", json={"url": "http://127.0.0.1:8000", "allow_private_ips": False})
    assert response.status_code == 400
    assert "SSRF Protection" in response.json()["detail"]
