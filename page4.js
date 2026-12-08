function renderPage4(container) {
  container.innerHTML = `
    <h1 class="hero-title">Before the Ends, <em>One last lookk.</em></h1>
    <canvas id="droneCanvas"></canvas>

    <div class="action-row">
      <button class="sleek-trigger" onclick="goToPage(5, 'Moved to page 5')">
        <span>Continue</span>
        <span class="arrow-circle">→</span>
      </button>
    </div>
  `;

  runDroneFinale();
}