let confessionOpen = false;

function renderPage5(container) {
  const lines = [
    "I don't really know how or when it happened—I just ended up feeling this way about you without ever planning to.",
    "I know you probably won't ever love me back, and I accept that.",
    "I just hope life gives you every happiness you truly deserve.",
    "Thank you for letting me feel what falling for someone genuinely feels like. I'll always wish you the very best, even from afar."
  ];

  container.innerHTML = `
    <h1 class="hero-title">One last <em>thought.</em></h1>

    ${!confessionOpen ? `
      <div style="text-align:center;" id="plainOpenWrap">
        <button class="tap-pill-btn" onclick="revealFinalLines()">
          <span>Tap to read this</span>
        </button>
      </div>
    ` : ""}

    <div class="message-panel" id="finalLinesPanel" style="display:${confessionOpen ? "block" : "none"};">
      ${lines.map((l, i) => `
        <p class="line-item ${confessionOpen ? "show" : ""}" id="fline_${i}">${l}</p>
      `).join("")}
    </div>

    <div class="action-row">
      <button class="sleek-trigger" onclick="goToPage(6, 'Moved to meet page')">
        <span>Next</span>
        <span class="arrow-circle">→</span>
      </button>
    </div>
  `;
}

function revealFinalLines() {
  confessionOpen = true;
  const panel = document.getElementById("finalLinesPanel");
  const openWrap = document.getElementById("plainOpenWrap");
  if (panel) panel.style.display = "block";
  if (openWrap) openWrap.style.display = "none";
  if (typeof logActivity === "function") logActivity("Opened final lines on Page 5");

  document.querySelectorAll(".line-item").forEach((el, idx) => {
    el.classList.remove("show");
    setTimeout(() => {
      el.classList.add("show");
    }, 150 + idx * 420);
  });
}

window.renderPage5 = renderPage5;
window.revealFinalLines = revealFinalLines;