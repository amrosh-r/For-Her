function renderPage2(container) {
  container.innerHTML = `
    <h1 class="hero-title">A few things I keep <em>to myself.</em></h1>

    <div class="reveal-card" onclick="toggleRevealCard(this, 'First reveal')">
      <p class="reveal-hint">Tap to read ✦</p>
      <p class="reveal-content">
        Those two days we really talked felt natural enough to stay on my mind, even if things got quiet after.
      </p>
    </div>

    <div class="reveal-card" onclick="toggleRevealCard(this, 'Second reveal')">
      <p class="reveal-hint">Tap to read ♡</p>
      <p class="reveal-content">
        I may be so talkative in chat, but in real life I just smile—and when we actually talk or call, I don't even get words to say.
      </p>
    </div>

    <div class="action-row">
      <button class="sleek-trigger" onclick="goToPage(3, 'Moved to page 3')">
        <span>Continue</span>
        <span class="arrow-circle">→</span>
      </button>
    </div>
  `;
}

function toggleRevealCard(card, label) {
  card.classList.toggle("open");
  logActivity("Toggled " + label);
}