function renderPage0(container) {
  container.innerHTML = `
    <div style="
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      width: 100%;
      max-width: 440px;
      margin: 0 auto;
      padding: 28px 22px;
      border-radius: 24px;
      background: rgba(255, 255, 255, 0.035);
      border: 1px solid rgba(255, 255, 255, 0.09);
      box-sizing: border-box;
    ">
      <div style="
        font-size: 11px;
        letter-spacing: 2px;
        text-transform: uppercase;
        color: rgba(251, 207, 232, 0.78);
        margin-bottom: 14px;
      ">
        Honest Note • Home
      </div>

      <h2 style="
        margin: 0 0 12px;
        font-family: 'Cormorant Garamond', Georgia, serif;
        font-size: clamp(28px, 6.5vw, 36px);
        line-height: 1.15;
        font-weight: 600;
        color: #ffffff;
        text-align: center;
      ">
        Dear, <span style="font-style: italic; color: #fbcfe8;">Mariyaa...</span> pause a second.
      </h2>

      <p style="
        margin: 0 0 10px;
        font-size: 14.5px;
        line-height: 1.65;
        color: rgba(255, 255, 255, 0.84);
        text-align: center;
      ">
        Just taking a quiet moment. I just want to share something real and simple from these past dayss🥹
      </p>

      <p style="
        margin: 0 0 24px;
        font-size: 13px;
        line-height: 1.5;
        color: rgba(253, 230, 138, 0.8);
        text-align: center;
      ">
        Read whenever it feels comfortable ❀
      </p>

      <div style="display: flex; justify-content: center; width: 100%;">
        <button
          type="button"
          onclick="startFromHome()"
          style="
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            margin: 0 auto;
            padding: 12px 28px;
            border-radius: 999px;
            border: 1px solid rgba(251, 207, 232, 0.45);
            background: rgba(251, 207, 232, 0.14);
            color: #ffffff;
            font-family: 'Quicksand', sans-serif;
            font-size: 14px;
            font-weight: 600;
            letter-spacing: 0.4px;
            cursor: pointer;
          "
        >
          <span>Begin</span>
          <span>→</span>
        </button>
      </div>
    </div>
  `;
}

function startFromHome() {
  if (typeof audioMode !== "undefined" && audioMode !== 2 && typeof applyAudioMode === "function") {
    applyAudioMode();
  }
  goToPage(1, "Started from home page");
}

window.renderPage0 = renderPage0;
window.startFromHome = startFromHome;