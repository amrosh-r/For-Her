function renderPage7(container) {
  const VIDEO_SRC = "her-video.mp4"; // Change to your actual video file name/path
  const WEB3FORMS_ACCESS_KEY = "63065be2-cf1c-4489-9c4d-2caa29dc6886";

   container.innerHTML = `
    <div style="
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      width: 100%;
      min-height: 420px;
      max-width: 390px;
      margin: 0 auto;
      padding: 14px 12px 14px;
      box-sizing: border-box;
    ">
      <div style="
        font-size: 10px;
        letter-spacing: 1.6px;
        text-transform: uppercase;
        color: rgba(251, 207, 232, 0.78);
        margin-bottom: 12px;
        text-align: center;
        width: 100%;
      ">
        Before I let this be
      </div>

      <div style="
        width: 100%;
        max-width: 215px;
        aspect-ratio: 4 / 5;
        border-radius: 18px;
        overflow: hidden;
        border: 1px solid rgba(255, 255, 255, 0.14);
        background: rgba(255, 255, 255, 0.04);
        box-shadow: 0 16px 36px rgba(0, 0, 0, 0.42);
        margin: 0 auto 16px;
        display: flex;
        align-items: center;
        justify-content: center;
      ">
        <video
          src="${VIDEO_SRC}"
          autoplay
          loop
          muted
          playsinline
          style="
            width: 100%;
            height: 100%;
            object-fit: cover;
            object-position: center 20%;
            display: block;
          "
        ></video>
      </div>

      <h2 style="
        margin: 0 auto 10px;
        font-family: 'Cormorant Garamond', Georgia, serif;
        font-size: clamp(20px, 5.2vw, 27px);
        line-height: 1.25;
        font-weight: 600;
        color: #ffffff;
        text-align: center;
        white-space: nowrap;
        width: 100%;
      ">
        I'm <em style="color: #fbcfe8;">Sooo sorry</em> for keeping this.
      </h2>

      <p style="
        margin: 0 auto 10px;
        font-size: 13px;
        line-height: 1.58;
        color: rgba(255, 255, 255, 0.84);
        max-width: 38ch;
        width: 100%;
        text-align: center;
        text-wrap: pretty;
      ">
        You sent it once, and I'm sorry I saved it. Thank you for the time and everything-Whishing you Peace🕊️.
      </p>

      <p style="
        margin: 7px auto 0;
        font-size: 12px;
        line-height: 1.5;
        color: rgba(253, 230, 138, 0.86);
        text-align: center;
        width: 100%;
      ">
        Take care of yourself, Mariyaa Celine pereiraa❀
      </p>

      <div style="
        margin-top: 16px;
        width: 100%;
        max-width: 310px;
        display: flex;
        flex-direction: column;
        gap: 8px;
      ">
        <textarea
          id="herReplyInput"
          rows="3"
          placeholder="Write something if you want to reply..."
          style="
            width: 100%;
            padding: 10px 12px;
            border-radius: 12px;
            border: 1px solid rgba(255, 255, 255, 0.16);
            background: rgba(255, 255, 255, 0.06);
            color: #ffffff;
            font-size: 12.5px;
            font-family: inherit;
            resize: none;
            outline: none;
            box-sizing: border-box;
          "
        ></textarea>

        <button
          id="sendReplyBtn"
          type="button"
          style="
            padding: 9px 16px;
            border-radius: 999px;
            border: none;
            background: #fbcfe8;
            color: #140e29;
            font-size: 12.5px;
            font-weight: 600;
            cursor: pointer;
          "
        >
          Send quietly
        </button>

        <p id="replyStatus" style="
          margin: 2px 0 0;
          font-size: 11.5px;
          line-height: 1.4;
          color: rgba(253, 230, 138, 0.9);
          text-align: center;
          min-height: 16px;
        "></p>
      </div>
    </div>
  `;

  const btn = container.querySelector("#sendReplyBtn");
  const input = container.querySelector("#herReplyInput");
  const status = container.querySelector("#replyStatus");

  if (btn && input && status) {
    btn.addEventListener("click", async () => {
      const message = input.value.trim();
      if (!message) {
        status.textContent = "Write a quick note if you'd like to send.";
        return;
      }

      btn.disabled = true;
      btn.textContent = "Sending...";
      status.textContent = "";

      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            subject: "Reply from Mariyaa page",
            from_name: "Page 7 Visitor",
            message: message
          })
        });

        const data = await res.json();
        if (data.success) {
          status.textContent = "Sent quietly. Thank you.";
          input.value = "";
          btn.style.display = "none";
        } else {
          status.textContent = data.message || "Couldn't send right now. Try again.";
          btn.disabled = false;
          btn.textContent = "Send quietly";
        }
      } catch (err) {
        status.textContent = "Network error. Please try again.";
        btn.disabled = false;
        btn.textContent = "Send quietly";
      }
    });
  }
}

window.renderPage7 = renderPage7;
