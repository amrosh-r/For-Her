let noteVisible = false;

function renderPage3(container) {
  container.innerHTML = `
    <h1 class="hero-title">Something I want <em>to say.</em></h1>

    <div class="message-panel" id="softNotePanel" style="display:${noteVisible ? "block" : "none"};">
      <p class="reveal-content" style="display:block;">
        Maybe it was just passing by, and I don't want to make things awkward for you at all. I just wanted to be real with you before letting it go.
      </p>
    </div>

    ${!noteVisible ? `
      <div style="text-align:center;" id="softBtnWrap">
        <button class="tap-pill-btn" onclick="openSoftNote()">
          <span>♡</span>
          <span>Tap to read this</span>
        </button>
      </div>
    ` : ""}

    <div class="action-row">
      <button class="sleek-trigger" onclick="goToPage(4, 'Moved to drone page')">
        <span>Continue</span>
        <span class="arrow-circle">→</span>
      </button>
    </div>
  `;
}

function openSoftNote() {
  noteVisible = true;
  const panel = document.getElementById("softNotePanel");
  const btnWrap = document.getElementById("softBtnWrap");
  if (panel) panel.style.display = "block";
  if (btnWrap) btnWrap.style.display = "none";
  logActivity("Opened note on Page 3");
}