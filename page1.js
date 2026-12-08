function renderPage1(container) {
  container.innerHTML = `
    <div style="
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: center;
      text-align: center;
      width: 100%;
      min-height: 440px;
      max-width: 430px;
      margin: 0 auto;
      padding: 20px 18px 10px;
      box-sizing: border-box;
    ">
      <div style="
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        width: 100%;
        margin-top: 8px;
      ">
        <div style="
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 5px 12px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.09);
          font-size: 11px;
          letter-spacing: 1.2px;
          text-transform: uppercase;
          color: rgba(251, 207, 232, 0.85);
          margin-bottom: 16px;
        ">
          <span>✦</span>
          <span>Quiet thoughts</span>
        </div>

        <h1 class="hero-title" style="
          text-align: center;
          margin: 0 auto 12px;
          width: 100%;
        ">
          It has only been a few <em>days</em>, yet it stayed.
        </h1>

        <p class="body-copy" style="
          text-align: center;
          margin: 0 auto 10px;
          max-width: 34ch;
          width: 100%;
        ">
          Didn't take long at all to feel comfortable around you—just a simple honesty that felt quiet and real.
        </p>

        <p class="cute-note" style="
          text-align: center;
          margin: 4px auto 0;
          width: 100%;
        ">
          If you're comfortable reading this ❀
        </p>

        <div style="
          width: 48px;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(251, 207, 232, 0.45), transparent);
          margin: 22px auto 6px;
        "></div>
      </div>

      <div style="
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        width: 100%;
        margin: 14px auto;
      ">
        <button
          type="button"
          class="pulse-ring"
          onclick="enterFromPage1()"
          style="
            margin: 0 auto;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            border: none;
            cursor: pointer;
          "
        >
          <span>Open</span>
        </button>

        <span style="
          margin-top: 14px;
          font-size: 11.5px;
          color: rgba(255, 255, 255, 0.48);
          letter-spacing: 0.4px;
        ">
          Tap to step inside
        </span>
      </div>

      <footer style="
        width: 100%;
        max-width: 360px;
        margin: 14px auto 0;
        padding-top: 12px;
        border-top: 1px solid rgba(255, 255, 255, 0.08);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        text-align: center;
        font-size: 11px;
        letter-spacing: 0.6px;
        color: rgba(255, 255, 255, 0.44);
        pointer-events: none;
      ">
        <span style="font-size: 12px; letter-spacing: 2px; color: rgba(251, 207, 232, 0.65);">
          🙃🥹
        </span>
      </footer>
    </div>
  `;
}

function enterFromPage1() {
  if (typeof audioMode !== "undefined" && audioMode !== 2 && typeof applyAudioMode === "function") {
    applyAudioMode();
  }
  goToPage(2, "Opened page 2");
}

window.renderPage1 = renderPage1;
window.enterFromPage1 = enterFromPage1;