document.addEventListener("DOMContentLoaded", () => {
  let activeJobId = null;
  let pollTimer = null;
  let currentPages = [];
  let selectedPageIndex = 0;
  let activeViewMode = "sequential"; // "sequential" or "categorized"
  let isEditMode = false;

  // DOM Elements
  const form = document.getElementById("crawl-form");
  const targetUrlInput = document.getElementById("target-url");
  const startBtn = document.getElementById("start-btn");
  const cancelBtn = document.getElementById("cancel-btn");
  const errorMessage = document.getElementById("error-message");
  const serverStatus = document.getElementById("server-status");

  const metricsSection = document.getElementById("metrics-section");
  const metricPages = document.getElementById("metric-pages");
  const metricQueued = document.getElementById("metric-queued");
  const metricImages = document.getElementById("metric-images");
  const metricLinks = document.getElementById("metric-links");
  const metricDuration = document.getElementById("metric-duration");
  const metricErrors = document.getElementById("metric-errors");

  const progressContainer = document.getElementById("progress-container");
  const progressBadge = document.getElementById("job-status-badge");
  const progressText = document.getElementById("progress-text");
  const progressBarFill = document.getElementById("progress-bar-fill");

  const resultsSection = document.getElementById("results-section");
  const downloadJsonBtn = document.getElementById("download-json-btn");
  const pagesNavList = document.getElementById("pages-nav-list");
  const pageDetailViewer = document.getElementById("page-detail-viewer");
  const errorsList = document.getElementById("errors-list");
  const pagesCount = document.getElementById("pages-count");
  const errorsCount = document.getElementById("errors-count");

  // Check Health Endpoint on boot
  checkServerHealth();

  async function checkServerHealth() {
    try {
      const res = await fetch("/api/health");
      if (res.ok) {
        serverStatus.innerHTML = `<span class="status-dot online"></span><span class="status-text">Server Ready</span>`;
      } else {
        serverStatus.innerHTML = `<span class="status-dot offline"></span><span class="status-text">Server Error</span>`;
      }
    } catch {
      serverStatus.innerHTML = `<span class="status-dot offline"></span><span class="status-text">Disconnected</span>`;
    }
  }

  // Form Submit Handler
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    hideError();

    const url = targetUrlInput.value.trim();
    if (!url) return;

    const payload = {
      url: url,
      max_pages: parseInt(document.getElementById("max-pages").value) || 25,
      max_depth: parseInt(document.getElementById("max-depth").value) || 3,
      request_delay: parseFloat(document.getElementById("request-delay").value) || 0.5,
      allow_subdomains: document.getElementById("allow-subdomains").checked,
      allow_private_ips: document.getElementById("allow-private-ips")?.checked ?? true
    };

    setLoadingState(true);

    try {
      const response = await fetch("/api/crawl", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Failed to start crawl job");
      }

      activeJobId = data.job_id;
      showCrawlState(data);
      startPolling(activeJobId);

    } catch (err) {
      showError(err.message);
      setLoadingState(false);
    }
  });

  // Cancel Button Handler
  cancelBtn.addEventListener("click", async () => {
    if (!activeJobId) return;

    try {
      await fetch(`/api/crawl/${activeJobId}/cancel`, { method: "POST" });
      cancelBtn.disabled = true;
      progressText.textContent = "Cancelling job...";
    } catch (err) {
      showError("Failed to cancel job: " + err.message);
    }
  });

  // Download JSON Handler
  downloadJsonBtn.addEventListener("click", () => {
    if (!activeJobId) return;
    window.location.href = `/api/crawl/${activeJobId}/download`;
  });

  // Tab switching
  document.querySelectorAll(".tab-btn").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(t => t.classList.remove("active"));
      document.querySelectorAll(".tab-content").forEach(c => c.classList.add("hidden"));

      tab.classList.add("active");
      const targetId = tab.getAttribute("data-tab");
      document.getElementById(targetId).classList.remove("hidden");
    });
  });

  function startPolling(jobId) {
    if (pollTimer) clearInterval(pollTimer);

    pollTimer = setInterval(async () => {
      try {
        const res = await fetch(`/api/crawl/${jobId}`);
        if (!res.ok) return;

        const results = await res.json();
        updateUI(results);

        if (["completed", "failed", "cancelled"].includes(results.status)) {
          clearInterval(pollTimer);
          setLoadingState(false);
        }
      } catch (err) {
        console.error("Polling error:", err);
      }
    }, 1000);
  }

  function updateUI(results) {
    metricsSection.classList.remove("hidden");
    metricPages.textContent = results.metrics.pages_scraped;
    metricQueued.textContent = `${results.metrics.pages_queued} in queue`;
    metricImages.textContent = results.metrics.images_downloaded;
    metricLinks.textContent = results.metrics.links_found;
    metricDuration.textContent = `${results.metrics.duration_seconds}s`;
    metricErrors.textContent = `${results.metrics.errors_count} errors`;

    progressBadge.textContent = results.status.toUpperCase();
    progressBadge.className = `badge badge-${results.status}`;
    progressText.textContent = `Crawling target: ${results.target_url}`;

    const totalTracked = results.metrics.pages_scraped + results.metrics.pages_queued;
    const progressPercent = totalTracked > 0 ? Math.round((results.metrics.pages_scraped / totalTracked) * 100) : 0;
    progressBarFill.style.width = `${progressPercent}%`;

    // Only overwrite currentPages if user is NOT actively editing
    if (!isEditMode) {
      currentPages = results.pages || [];
      pagesCount.textContent = currentPages.length;
      resultsSection.classList.remove("hidden");

      renderPagesSidebar();
      if (currentPages.length > 0 && selectedPageIndex < currentPages.length) {
        renderPageDetail(currentPages[selectedPageIndex]);
      } else if (currentPages.length === 0) {
        pageDetailViewer.innerHTML = `<div class="empty-state">No pages scraped yet. Waiting for workers...</div>`;
      }
    }

    renderErrors(results.errors || []);
  }

  function renderPagesSidebar() {
    if (currentPages.length === 0) {
      pagesNavList.innerHTML = `<p class="text-muted text-sm">Scanning target site...</p>`;
      return;
    }

    pagesNavList.innerHTML = currentPages.map((page, idx) => {
      const urlObj = new URL(page.url);
      const pathStr = urlObj.pathname === "/" ? "/ (Home)" : urlObj.pathname;
      const displayTitle = page.title || getPageTitleFallback(pathStr);
      const icon = getPageIcon(pathStr, displayTitle);
      const isActive = idx === selectedPageIndex ? "active" : "";

      return `
        <button class="nav-page-item ${isActive}" data-index="${idx}">
          <div class="nav-page-title">${icon} ${escapeHtml(displayTitle)}</div>
          <div class="nav-page-path">${escapeHtml(pathStr)}</div>
          <div class="nav-page-pills">
            <span class="mini-pill">🖼️ ${(page.images || []).length}</span>
            <span class="mini-pill">📁 ${(page.documents || []).length}</span>
            <span class="mini-pill">📄 ${(page.paragraphs || []).length}</span>
          </div>
        </button>
      `;
    }).join("");

    pagesNavList.querySelectorAll(".nav-page-item").forEach(item => {
      item.addEventListener("click", () => {
        const idx = parseInt(item.getAttribute("data-index"));
        selectedPageIndex = idx;
        isEditMode = false;
        renderPagesSidebar();
        renderPageDetail(currentPages[idx]);
      });
    });
  }

  function renderPageDetail(page) {
    if (!page) return;

    const contentBlocks = page.content_blocks || [];
    const documents = page.documents || [];
    const images = page.images || [];
    const paragraphs = page.paragraphs || [];
    const headings = page.headings || [];
    const tables = page.tables || [];

    let html = `
      <div class="detail-header-card">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 1rem; flex-wrap: wrap;">
          <div>
            ${isEditMode ? `
              <label class="edit-label">Page Title</label>
              <input type="text" id="edit-page-title" class="edit-input edit-title-input" value="${escapeHtml(page.title || '')}">
            ` : `
              <h2 class="detail-title">🌐 ${escapeHtml(page.title || "Page Details")}</h2>
            `}
            <a href="${escapeHtml(page.url)}" target="_blank" class="detail-url-link">🔗 ${escapeHtml(page.url)} ↗</a>
          </div>
          
          <div class="action-buttons-group">
            <button class="btn btn-sm ${isEditMode ? 'btn-danger' : 'btn-secondary'}" id="toggle-edit-btn">
              ${isEditMode ? '❌ Exit Edit Mode' : '✏️ Edit Page Content'}
            </button>
            ${!isEditMode ? `
              <div class="view-mode-toggle">
                <button class="btn btn-sm ${activeViewMode === 'sequential' ? 'btn-primary' : 'btn-secondary'}" id="mode-seq-btn">
                  📄 Original Page Flow
                </button>
                <button class="btn btn-sm ${activeViewMode === 'categorized' ? 'btn-primary' : 'btn-secondary'}" id="mode-cat-btn">
                  📂 Categorized View
                </button>
              </div>
            ` : ''}
          </div>
        </div>

        ${isEditMode ? `
          <div style="margin-top: 0.8rem;">
            <label class="edit-label">Meta Description</label>
            <textarea id="edit-meta-desc" class="edit-textarea" rows="2">${escapeHtml(page.meta_description || '')}</textarea>
          </div>
        ` : (page.meta_description ? `
          <div class="detail-meta-desc">
            <strong>Meta Description:</strong> ${escapeHtml(page.meta_description)}
          </div>
        ` : '')}
      </div>
    `;

    if (isEditMode) {
      // -------------------------------------------------------------
      // EDIT MODE INTERFACE
      // -------------------------------------------------------------
      html += `<div class="edit-container" id="edit-blocks-wrapper">`;
      html += `<h3 class="block-title">✏️ Editing Page Content Blocks</h3>`;

      contentBlocks.forEach((block, bIdx) => {
        html += `<div class="edit-block-card" data-block-index="${bIdx}">`;
        html += `<div class="edit-block-header">`;
        html += `<span class="badge badge-queued">${block.block_type.toUpperCase()}</span>`;
        html += `<button class="btn btn-sm btn-danger remove-block-btn" data-block-index="${bIdx}">🗑️ Delete</button>`;
        html += `</div>`;

        if (block.block_type === "heading") {
          html += `
            <div class="field-row">
              <select class="edit-select block-level-input">
                ${[1,2,3,4,5,6].map(lvl => `<option value="${lvl}" ${block.level === lvl ? 'selected' : ''}>H${lvl}</option>`).join("")}
              </select>
              <input type="text" class="edit-input block-text-input" value="${escapeHtml(block.text || '')}">
            </div>
          `;
        } else if (block.block_type === "paragraph") {
          html += `
            <textarea class="edit-textarea block-text-input" rows="3">${escapeHtml(block.text || '')}</textarea>
          `;
        } else if (block.block_type === "image") {
          html += `
            <div class="field">
              <label>Image URL</label>
              <input type="text" class="edit-input block-src-input" value="${escapeHtml(block.src || '')}">
            </div>
            <div class="field" style="margin-top: 0.5rem;">
              <label>Alt Description</label>
              <input type="text" class="edit-input block-alt-input" value="${escapeHtml(block.alt || '')}">
            </div>
          `;
        } else if (block.block_type === "table") {
          html += `
            <div class="table-responsive">
              <table class="data-table edit-table-element">
                <thead>
                  <tr>
                    ${(block.headers || []).map((h, hIdx) => `<th><input type="text" class="edit-cell-input table-header-cell" data-hidx="${hIdx}" value="${escapeHtml(h)}"></th>`).join("")}
                  </tr>
                </thead>
                <tbody>
                  ${(block.rows || []).map((row, rIdx) => `
                    <tr>
                      ${row.map((cell, cIdx) => `<td><input type="text" class="edit-cell-input table-body-cell" data-ridx="${rIdx}" data-cidx="${cIdx}" value="${escapeHtml(cell)}"></td>`).join("")}
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          `;
        } else if (block.block_type === "document") {
          html += `
            <div class="field-row">
              <input type="text" class="edit-input block-doc-filename" placeholder="Filename" value="${escapeHtml(block.filename || '')}">
              <input type="text" class="edit-input block-doc-url" placeholder="URL" value="${escapeHtml(block.url || '')}">
            </div>
          `;
        }

        html += `</div>`; // end edit-block-card
      });

      html += `</div>`; // end edit-container

      // Add New Block Toolbar & Save Changes Button
      html += `
        <div class="edit-toolbar glass-panel">
          <div class="add-buttons-group">
            <button class="btn btn-secondary btn-sm" id="add-heading-btn">➕ Add Heading</button>
            <button class="btn btn-secondary btn-sm" id="add-paragraph-btn">➕ Add Paragraph</button>
            <button class="btn btn-secondary btn-sm" id="add-image-btn">➕ Add Image</button>
            <button class="btn btn-secondary btn-sm" id="add-table-btn">➕ Add Table</button>
            <button class="btn btn-secondary btn-sm" id="add-doc-btn">➕ Add Document</button>
          </div>
          <button class="btn btn-primary" id="save-page-edits-btn">💾 Save Changes to Page</button>
        </div>
      `;

    } else if (activeViewMode === "sequential") {
      // -------------------------------------------------------------
      // ORIGINAL SEQUENTIAL FLOW VIEW
      // -------------------------------------------------------------
      html += `<div class="sequential-page-container">`;
      if (contentBlocks.length === 0) {
        html += `<div class="empty-state">No content stream detected for this page.</div>`;
      } else {
        contentBlocks.forEach(block => {
          if (block.block_type === "heading") {
            const level = block.level || 2;
            html += `<h${level} class="seq-heading seq-h${level}">H${level}: ${escapeHtml(block.text)}</h${level}>`;

          } else if (block.block_type === "paragraph") {
            html += `<p class="seq-paragraph">${escapeHtml(block.text)}</p>`;

          } else if (block.block_type === "image") {
            const imgSrc = block.local_path ? `/${block.local_path}` : block.src;
            html += `
              <figure class="seq-image-figure">
                <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(block.alt || 'Scraped Image')}" loading="lazy" onerror="this.style.display='none'">
                ${block.alt ? `<figcaption class="seq-figcaption">📷 ${escapeHtml(block.alt)}</figcaption>` : ''}
              </figure>
            `;

          } else if (block.block_type === "table") {
            html += `
              <div class="table-responsive seq-table-wrapper">
                <table class="data-table">
                  ${block.headers && block.headers.length > 0 ? `
                    <thead>
                      <tr>${block.headers.map(h => `<th>${escapeHtml(h)}</th>`).join("")}</tr>
                    </thead>
                  ` : ''}
                  <tbody>
                    ${(block.rows || []).map(row => `
                      <tr>${row.map(cell => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>
                    `).join("")}
                  </tbody>
                </table>
              </div>
            `;

          } else if (block.block_type === "document") {
            html += `
              <div class="doc-card seq-doc-card">
                <div class="doc-info">
                  <div class="doc-name">📁 ${escapeHtml(block.filename || block.text)}</div>
                  <span class="doc-ext-badge">${escapeHtml(block.extension || 'doc')}</span>
                </div>
                <a href="${escapeHtml(block.url)}" target="_blank" class="btn btn-secondary btn-sm" download>
                  Download ⬇️
                </a>
              </div>
            `;
          }
        });
      }
      html += `</div>`;

    } else {
      // -------------------------------------------------------------
      // CATEGORIZED VIEW
      // -------------------------------------------------------------
      html += `
        ${documents.length > 0 ? `
          <div class="content-block">
            <h3 class="block-title">📁 Downloadable Documents (${documents.length})</h3>
            <div class="docs-grid">
              ${documents.map(doc => `
                <div class="doc-card">
                  <div class="doc-info">
                    <div class="doc-name">${escapeHtml(doc.filename)}</div>
                    <span class="doc-ext-badge">${escapeHtml(doc.extension)}</span>
                  </div>
                  <a href="${escapeHtml(doc.url)}" target="_blank" class="btn btn-secondary btn-sm" download>Download ⬇️</a>
                </div>
              `).join("")}
            </div>
          </div>
        ` : ''}

        <div class="content-block">
          <h3 class="block-title">📝 Descriptions & Page Text (${paragraphs.length})</h3>
          <div class="paragraphs-wrapper">
            ${paragraphs.length > 0 
              ? paragraphs.map(p => `<p>${escapeHtml(p)}</p>`).join("")
              : `<p class="text-muted">No text paragraphs detected on this page.</p>`
            }
          </div>
        </div>

        ${images.length > 0 ? `
          <div class="content-block">
            <h3 class="block-title">🖼️ Page Media & Images (${images.length})</h3>
            <div class="image-gallery-grid">
              ${images.map(img => {
                const imgSrc = img.local_path ? `/${img.local_path}` : img.src;
                return `
                  <div class="image-card">
                    <div class="image-thumbnail-wrapper">
                      <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(img.alt || 'Scraped image')}" loading="lazy" onerror="this.src='https://via.placeholder.com/150?text=Image'">
                    </div>
                    <div class="image-card-footer">
                      <span class="image-alt" title="${escapeHtml(img.alt)}">${escapeHtml(img.alt || 'Image')}</span>
                      <a href="${escapeHtml(imgSrc)}" target="_blank" class="detail-url-link">Open ↗</a>
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        ` : ''}

        ${tables.length > 0 ? `
          <div class="content-block">
            <h3 class="block-title">📊 Data Tables (${tables.length})</h3>
            ${tables.map(table => `
              <div class="table-responsive">
                <table class="data-table">
                  ${table.headers.length > 0 ? `
                    <thead>
                      <tr>${table.headers.map(h => `<th>${escapeHtml(h)}</th>`).join("")}</tr>
                    </thead>
                  ` : ''}
                  <tbody>
                    ${table.rows.map(row => `
                      <tr>${row.map(cell => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>
                    `).join("")}
                  </tbody>
                </table>
              </div>
            `).join("")}
          </div>
        ` : ''}
      `;
    }

    pageDetailViewer.innerHTML = html;

    // Attach Event Listeners for Edit Mode & View Mode Buttons
    const toggleEditBtn = document.getElementById("toggle-edit-btn");
    if (toggleEditBtn) {
      toggleEditBtn.addEventListener("click", () => {
        isEditMode = !isEditMode;
        renderPageDetail(page);
      });
    }

    const seqBtn = document.getElementById("mode-seq-btn");
    const catBtn = document.getElementById("mode-cat-btn");
    if (seqBtn && catBtn) {
      seqBtn.addEventListener("click", () => {
        activeViewMode = "sequential";
        renderPageDetail(page);
      });
      catBtn.addEventListener("click", () => {
        activeViewMode = "categorized";
        renderPageDetail(page);
      });
    }

    // Attach Event Listeners for Edit Controls
    if (isEditMode) {
      attachEditEventListeners(page);
    }
  }

  function attachEditEventListeners(page) {
    // Delete block button listener
    document.querySelectorAll(".remove-block-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const bIdx = parseInt(btn.getAttribute("data-block-index"));
        page.content_blocks.splice(bIdx, 1);
        renderPageDetail(page);
      });
    });

    // Add Block buttons
    document.getElementById("add-heading-btn")?.addEventListener("click", () => {
      page.content_blocks.push({ block_type: "heading", level: 2, text: "New Heading" });
      renderPageDetail(page);
    });

    document.getElementById("add-paragraph-btn")?.addEventListener("click", () => {
      page.content_blocks.push({ block_type: "paragraph", text: "New paragraph description text." });
      renderPageDetail(page);
    });

    document.getElementById("add-image-btn")?.addEventListener("click", () => {
      page.content_blocks.push({ block_type: "image", src: "https://example.com/image.png", alt: "New Image Description" });
      renderPageDetail(page);
    });

    document.getElementById("add-table-btn")?.addEventListener("click", () => {
      page.content_blocks.push({
        block_type: "table",
        headers: ["Column 1", "Column 2"],
        rows: [["Cell 1", "Cell 2"]]
      });
      renderPageDetail(page);
    });

    document.getElementById("add-doc-btn")?.addEventListener("click", () => {
      page.content_blocks.push({
        block_type: "document",
        filename: "file.pdf",
        extension: ".pdf",
        url: "https://example.com/file.pdf"
      });
      renderPageDetail(page);
    });

    // Save Page Changes button listener
    document.getElementById("save-page-edits-btn")?.addEventListener("click", async () => {
      // Collect updated data from DOM inputs
      page.title = document.getElementById("edit-page-title").value.trim();
      page.meta_description = document.getElementById("edit-meta-desc").value.trim();

      const blockCards = document.querySelectorAll(".edit-block-card");
      const updatedBlocks = [];
      const updatedHeadings = [];
      const updatedParagraphs = [];
      const updatedImages = [];
      const updatedDocuments = [];
      const updatedTables = [];

      blockCards.forEach((card, bIdx) => {
        const origBlock = page.content_blocks[bIdx];
        if (!origBlock) return;

        if (origBlock.block_type === "heading") {
          const level = parseInt(card.querySelector(".block-level-input").value);
          const text = card.querySelector(".block-text-input").value.trim();
          updatedBlocks.push({ block_type: "heading", level: level, text: text });
          updatedHeadings.push({ level: level, text: text });

        } else if (origBlock.block_type === "paragraph") {
          const text = card.querySelector(".block-text-input").value.trim();
          updatedBlocks.push({ block_type: "paragraph", text: text });
          updatedParagraphs.push(text);

        } else if (origBlock.block_type === "image") {
          const src = card.querySelector(".block-src-input").value.trim();
          const alt = card.querySelector(".block-alt-input").value.trim();
          updatedBlocks.push({ block_type: "image", src: src, alt: alt, local_path: origBlock.local_path });
          updatedImages.push({ src: src, alt: alt, local_path: origBlock.local_path });

        } else if (origBlock.block_type === "table") {
          const headers = [];
          card.querySelectorAll(".table-header-cell").forEach(inp => headers.push(inp.value.trim()));
          const rowInputs = card.querySelectorAll("tbody tr");
          const rows = [];
          rowInputs.forEach(tr => {
            const rowCells = [];
            tr.querySelectorAll(".table-body-cell").forEach(inp => rowCells.push(inp.value.trim()));
            rows.push(rowCells);
          });

          updatedBlocks.push({ block_type: "table", headers: headers, rows: rows });
          updatedTables.push({ headers: headers, rows: rows });

        } else if (origBlock.block_type === "document") {
          const filename = card.querySelector(".block-doc-filename").value.trim();
          const url = card.querySelector(".block-doc-url").value.trim();
          const ext = filename.includes(".") ? filename.substring(filename.lastIndexOf(".")) : ".doc";

          updatedBlocks.push({ block_type: "document", filename: filename, url: url, extension: ext, text: filename });
          updatedDocuments.push({ filename: filename, url: url, extension: ext, text: filename });
        }
      });

      page.content_blocks = updatedBlocks;
      page.headings = updatedHeadings;
      page.paragraphs = updatedParagraphs;
      page.images = updatedImages;
      page.documents = updatedDocuments;
      page.tables = updatedTables;

      // Persist to server if activeJobId exists
      if (activeJobId) {
        try {
          const res = await fetch(`/api/crawl/${activeJobId}/pages/${selectedPageIndex}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(page)
          });
          if (res.ok) {
            alert("Page content updated and saved to report!");
          }
        } catch (err) {
          console.error("Save error:", err);
        }
      }

      isEditMode = false;
      renderPagesSidebar();
      renderPageDetail(page);
    });
  }

  function renderErrors(errors) {
    errorsCount.textContent = errors.length;
    if (errors.length === 0) {
      errorsList.innerHTML = `<p class="text-muted">No errors encountered.</p>`;
      return;
    }

    errorsList.innerHTML = errors.map(err => `
      <div class="page-item" style="border-color: rgba(239,68,68,0.3); padding: 1rem; margin-bottom: 0.75rem; border-radius: 8px;">
        <div class="nav-page-path">${escapeHtml(err.url)}</div>
        <div style="color: #fca5a5; font-size: 0.85rem; margin-top: 0.4rem;">⚠️ ${escapeHtml(err.error)}</div>
      </div>
    `).join("");
  }

  function getPageIcon(path, title) {
    const p = (path + " " + title).toLowerCase();
    if (p.includes("home") || path === "/ (Home)") return "🏠";
    if (p.includes("service")) return "🛠️";
    if (p.includes("about")) return "ℹ️";
    if (p.includes("program") || p.includes("course")) return "🎓";
    if (p.includes("contact")) return "📞";
    if (p.includes("blog") || p.includes("news")) return "📰";
    if (p.includes("product") || p.includes("shop")) return "🛍️";
    return "📄";
  }

  function getPageTitleFallback(path) {
    if (path.includes("Home")) return "Home Page";
    const parts = path.split("/").filter(Boolean);
    if (parts.length > 0) {
      return parts[parts.length - 1].replace(/[-_]/g, " ").toUpperCase();
    }
    return "Untitled Page";
  }

  function showCrawlState(jobData) {
    progressContainer.classList.remove("hidden");
    cancelBtn.classList.remove("hidden");
    cancelBtn.disabled = false;
    metricsSection.classList.remove("hidden");
  }

  function setLoadingState(isLoading) {
    if (isLoading) {
      startBtn.disabled = true;
      startBtn.querySelector(".btn-text").textContent = "Scraping...";
      cancelBtn.classList.remove("hidden");
    } else {
      startBtn.disabled = false;
      startBtn.querySelector(".btn-text").textContent = "Start Scraping";
      cancelBtn.add("hidden");
    }
  }

  function showError(msg) {
    errorMessage.textContent = msg;
    errorMessage.classList.remove("hidden");
  }

  function hideError() {
    errorMessage.classList.add("hidden");
  }

  function escapeHtml(str) {
    if (!str) return "";
    return str.replace(/[&<>"']/g, match => {
      const chars = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
      return chars[match];
    });
  }
});
