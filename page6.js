// ================= PAGE 6 =================
const SAD_EMOJI = ""; // Paste your crying emoji here
let isSubmittingMeet = false;

function renderPage6(container) {
  const days = ["This week", "Weekend", "Next week"];
  const times = ["Morning", "Evening"];

  container.innerHTML = `
    <h1 class="hero-title">I'd really like to <em>meet</em> you sometime.</h1>
    <p class="body-copy">
      Whenever it feels right to you, just let me know. No pressure either way.
    </p>

    <span class="field-label">Option <span class="req-star">*</span></span>
    <div class="dual-choice" id="meetChoiceGroup">
      <button class="choice-btn ${meetData.choice === "Meet" ? "active-meet" : ""}"
        onclick="selectMeetChoice('Meet')">
        Meet ✦
      </button>
      <button class="choice-btn ${meetData.choice === "No Meet" ? "active-nomeet" : ""}"
        onclick="selectMeetChoice('No Meet')">
        No Meet
      </button>
    </div>

    <div id="meetDetailsBox"></div>

    <div class="action-row">
      <button class="sleek-trigger" id="sendMeetBtn" onclick="sendMeetFinal()">
        <span>Send</span>
        <span class="arrow-circle">→</span>
      </button>
    </div>
    <p class="status-note" id="meetStatusMsg"></p>
  `;

  drawMeetDetails(days, times);
}

function drawMeetDetails(days, times) {
  const box = document.getElementById("meetDetailsBox");
  if (!box) return;

  if (!meetData.choice) {
    box.innerHTML = `
      <p class="req-hint">Please choose Meet or No Meet to continue.</p>
    `;
    return;
  }

  if (meetData.choice === "No Meet") {
    const crySuffix = SAD_EMOJI ? ` ${SAD_EMOJI}` : "";
    box.innerHTML = `
      <div class="sad-box">
        <p style="margin-bottom:6px; color:#e5e0f2;">I understand if you don't feel like meeting, that's okay.</p>
        <p style="margin-bottom:0; color:#b8b0cc; font-size:13px;">It hurts a little because those two good days felt real to me, but I won't push or make things heavy.</p>
      </div>
      <span class="field-label">Note <span class="req-opt">(Optional)</span></span>
      <input type="text" class="sleek-input" id="meetNoteField"
        placeholder="Anything you want to say...😭${crySuffix}" value="${meetData.note}" />
    `;
    return;
  }

  box.innerHTML = `
    <span class="field-label">Day <span class="req-star">*</span></span>
    <div class="chip-group" id="meetDayGroup">
      ${days.map(d => `
        <button class="choice-chip ${meetData.day === d ? "selected" : ""}"
          onclick="pickMeetProp(this, 'day', '${d}', 'meetDayGroup')">${d}</button>
      `).join("")}
    </div>

    <span class="field-label">Time</span>
    <div class="chip-group" id="meetTimeGroup">
      ${times.map(t => `
        <button class="choice-chip ${meetData.time === t ? "selected" : ""}"
          onclick="pickMeetProp(this, 'time', '${t}', 'meetTimeGroup')">${t}</button>
      `).join("")}
    </div>

    <span class="field-label">Place <span class="req-star">*</span></span>
    <input type="text" class="sleek-input" id="meetPlaceField"
      placeholder="Any comfortable spot..." value="${meetData.place}"
      oninput="clearPlaceRequiredError()" />
    <p class="req-hint req-error" id="meetPlaceErr" style="display:none; margin-top:5px;">Please enter a place</p>

    <span class="field-label">Note</span>
    <input type="text" class="sleek-input" id="meetNoteField"
      placeholder="Optional note..." value="${meetData.note}" />
  `;
}

function clearPlaceRequiredError() {
  const placeEl = document.getElementById("meetPlaceField");
  const placeErr = document.getElementById("meetPlaceErr");
  if (placeEl) placeEl.classList.remove("input-req-err");
  if (placeErr) placeErr.style.display = "none";
}

function selectMeetChoice(val) {
  meetData.choice = val;
  const status = document.getElementById("meetStatusMsg");
  if (status) {
    status.textContent = "";
    status.classList.remove("req-error");
  }
  if (typeof logActivity === "function") logActivity("Meet selection: " + val);
  renderPage6(document.getElementById("appView"));
}

function pickMeetProp(btn, key, val, groupId) {
  meetData[key] = val;
  document.querySelectorAll(`#${groupId} .choice-chip`).forEach(c => c.classList.remove("selected"));
  btn.classList.add("selected");
  const status = document.getElementById("meetStatusMsg");
  if (status) {
    status.textContent = "";
    status.classList.remove("req-error");
  }
  if (typeof logActivity === "function") logActivity(`Meet ${key}: ${val}`);
}

async function submitToWeb3Forms(payloadData) {
  const fd = new FormData();
  fd.append("access_key", WEB3FORMS_ACCESS_KEY);
  fd.append("subject", `Meet Response (${sessionId}): ${payloadData.choice}`);
  fd.append("from_name", "Mariyaaa Digital Card");

  Object.entries(payloadData).forEach(([k, v]) => {
    fd.append(k, v);
  });

  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    body: fd
  });

  if (res.status === 429) {
    throw new Error("RATE_LIMIT_429");
  }

  let data = {};
  try {
    data = await res.json();
  } catch (_) {}

  if (!res.ok || data.success === false) {
    throw new Error(data.message || `HTTP ${res.status}`);
  }
  return data;
}

function moveToClosingPage() {
  if (typeof goToPage === "function") {
    goToPage(7, "Moved to closing photo page after meet response");
  }
}

async function sendMeetFinal() {
  if (isSubmittingMeet) return;

  const placeEl = document.getElementById("meetPlaceField");
  const noteEl = document.getElementById("meetNoteField");
  const placeErr = document.getElementById("meetPlaceErr");
  if (placeEl) meetData.place = placeEl.value.trim();
  if (noteEl) meetData.note = noteEl.value.trim();

  const status = document.getElementById("meetStatusMsg");
  const btn = document.getElementById("sendMeetBtn");

  clearPlaceRequiredError();

  if (!meetData.choice) {
    if (status) {
      status.classList.add("req-error");
      status.textContent = "Please select Meet or No Meet first.";
    }
    return;
  }

  if (meetData.choice === "Meet") {
    if (!meetData.day) {
      if (status) {
        status.classList.add("req-error");
        status.textContent = "Please select a Day (* required).";
      }
      return;
    }
    if (!meetData.place) {
      if (placeEl) placeEl.classList.add("input-req-err");
      if (placeErr) placeErr.style.display = "block";
      if (placeEl) placeEl.focus();
      return;
    }
  }

  isSubmittingMeet = true;
  if (status) status.classList.remove("req-error");
  if (btn) btn.disabled = true;
  if (status) status.textContent = "Sending...";

  const formPayload = meetData.choice === "No Meet"
    ? {
        choice: "No Meet",
        note: meetData.note || "-"
      }
    : {
        choice: meetData.choice,
        day: meetData.day,
        time: meetData.time || "-",
        place: meetData.place,
        note: meetData.note || "-"
      };

  try {
    await submitToWeb3Forms(formPayload);
  } catch (_) {
    // Even if submission hits a temporary limit, continue smoothly to the closing page
  } finally {
    if (status) {
      status.textContent = meetData.choice === "No Meet"
        ? "Thank you for being honest. Take care of yourself."
        : "Looking forward to it ✦";
    }
    setTimeout(() => {
      isSubmittingMeet = false;
      moveToClosingPage();
    }, 900);
  }
}

window.renderPage6 = renderPage6;
window.selectMeetChoice = selectMeetChoice;
window.pickMeetProp = pickMeetProp;
window.sendMeetFinal = sendMeetFinal;
window.clearPlaceRequiredError = clearPlaceRequiredError;
window.moveToClosingPage = moveToClosingPage;