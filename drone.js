const HER_PHOTO = "her-photo.jpg";
const FULL_NAME_LINE = "Still here.";

let droneAnimId = null;

function createHeartPath(cx, cy, radius) {
  const path = new Path2D();
  const scaleX = (radius / 16) * 1.12;
  const scaleY = (radius / 16) * 1.02;
  const steps = 140;
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const hx = 16 * Math.pow(Math.sin(t), 3);
    const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) - 1.2;
    const px = cx + hx * scaleX;
    const py = cy + hy * scaleY;
    if (i === 0) path.moveTo(px, py);
    else path.lineTo(px, py);
  }
  path.closePath();
  return path;
}

function runDroneFinale() {
  if (droneAnimId) {
    cancelAnimationFrame(droneAnimId);
    droneAnimId = null;
  }

  const canvas = document.getElementById("droneCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const rect = canvas.getBoundingClientRect();
  const W = Math.max(280, rect.width);
  const H = Math.max(240, rect.height);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const cx = W / 2;
  const ringY = H * 0.25;
  const ringR = Math.min(W, H) * 0.13;
  const textY = H * 0.77;
  const faceY = H * 0.47;

  const isTouchDevice = window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;

  const pointer = {
    x: -9999,
    y: -9999,
    prevX: -9999,
    prevY: -9999,
    vx: 0,
    vy: 0,
    active: false,
    radius: isTouchDevice
      ? Math.max(54, Math.min(W, H) * 0.23)
      : Math.max(42, Math.min(W, H) * 0.17)
  };

  function updatePointer(clientX, clientY) {
    const r = canvas.getBoundingClientRect();
    const nx = clientX - r.left;
    const ny = clientY - r.top;

    if (pointer.active && pointer.prevX > -9000) {
      pointer.vx = (nx - pointer.prevX) * 0.45;
      pointer.vy = (ny - pointer.prevY) * 0.45;
    }

    pointer.prevX = nx;
    pointer.prevY = ny;
    pointer.x = nx;
    pointer.y = ny;
    pointer.active = true;
  }

  function clearPointer() {
    pointer.active = false;
    pointer.x = -9999;
    pointer.y = -9999;
    pointer.prevX = -9999;
    pointer.prevY = -9999;
    pointer.vx = 0;
    pointer.vy = 0;
  }

  canvas.addEventListener("pointerdown", (e) => {
    if (canvas.setPointerCapture) {
      try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
    }
    updatePointer(e.clientX, e.clientY);
  }, { passive: true });

  canvas.addEventListener("pointermove", (e) => {
    if (e.pointerType === "mouse" || pointer.active) {
      updatePointer(e.clientX, e.clientY);
    }
  }, { passive: true });

  canvas.addEventListener("pointerup", clearPointer, { passive: true });
  canvas.addEventListener("pointercancel", clearPointer, { passive: true });
  canvas.addEventListener("pointerleave", (e) => {
    if (e.pointerType === "mouse") clearPointer();
  }, { passive: true });

  canvas.addEventListener("touchstart", (e) => {
    if (e.touches.length > 0) {
      updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: true });

  canvas.addEventListener("touchmove", (e) => {
    e.preventDefault();
    if (e.touches.length > 0) {
      updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: false });

  canvas.addEventListener("touchend", clearPointer, { passive: true });
  canvas.addEventListener("touchcancel", clearPointer, { passive: true });

  function drawSky() {
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, "#080614");
    grad.addColorStop(0.65, "#140e29");
    grad.addColorStop(1, "#211438");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
  }

  function sampleProgressiveLine(text, preferredSize) {
    const off = document.createElement("canvas");
    off.width = Math.floor(W);
    off.height = Math.floor(H);
    const oCtx = off.getContext("2d");

    let size = preferredSize;
    oCtx.font = `800 ${size}px 'Inter', Arial, sans-serif`;
    const maxAllowedW = W * 0.78;
    const measured = oCtx.measureText(text).width;
    if (measured > maxAllowedW) {
      size = Math.max(14, Math.floor(size * (maxAllowedW / measured)));
      oCtx.font = `800 ${size}px 'Inter', Arial, sans-serif`;
    }

    oCtx.fillStyle = "#ffffff";
    oCtx.textAlign = "center";
    oCtx.textBaseline = "middle";
    oCtx.fillText(text, W / 2, textY);

    const px = oCtx.getImageData(0, 0, off.width, off.height).data;
    const pts = [];
    let minX = W;
    let maxX = 0;

    for (let y = 0; y < off.height; y += 2) {
      for (let x = 0; x < off.width; x += 2) {
        if (px[(y * off.width + x) * 4 + 3] > 120) {
          pts.push({ x, y });
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
        }
      }
    }

    const span = Math.max(1, maxX - minX);
    pts.forEach(p => {
      p.progress = (p.x - minX) / span;
    });
    return pts;
  }

  const namePts = sampleProgressiveLine(FULL_NAME_LINE, Math.min(28, Math.max(18, W * 0.068)));

  const img = new Image();
  img.crossOrigin = "anonymous";
  img.src = HER_PHOTO;

  img.onload = () => {
    const sw = 180;
    const sh = 180;
    const off = document.createElement("canvas");
    off.width = sw;
    off.height = sh;
    const oCtx = off.getContext("2d");

    // Wider crop so more of the face stays visible inside the heart
    const crop = Math.min(img.width, img.height) * 0.8;
    const sx = Math.max(0, (img.width - crop) * 0.5);
    const sy = Math.max(0, img.height * 0.05);
    oCtx.drawImage(img, sx, sy, crop, crop, 0, 0, sw, sh);

    const data = oCtx.getImageData(0, 0, sw, sh).data;
    const faceBox = Math.min(W * 0.78, H * 0.82);

    const cleanPortrait = document.createElement("canvas");
    cleanPortrait.width = 320;
    cleanPortrait.height = 320;
    const pCtx = cleanPortrait.getContext("2d");
    const portraitHeart = createHeartPath(160, 162, 150);
    pCtx.save();
    pCtx.clip(portraitHeart);
    pCtx.drawImage(img, sx, sy, crop, crop, 0, 0, 320, 320);
    const vig = pCtx.createRadialGradient(160, 160, 65, 160, 160, 156);
    vig.addColorStop(0, "rgba(18,12,34,0)");
    vig.addColorStop(1, "rgba(18,12,34,0.88)");
    pCtx.fillStyle = vig;
    pCtx.fillRect(0, 0, 320, 320);
    pCtx.restore();

    const sampleHeart = createHeartPath(sw * 0.5, sh * 0.5, 150 * (sw / 320));
    const fullDronePts = [];
    for (let y = 3; y < sh - 3; y += 2) {
      for (let x = 3; x < sw - 3; x += 2) {
        if (!oCtx.isPointInPath(sampleHeart, x, y)) continue;

        const nx = (x - sw * 0.5) / (sw * 0.5);
        const ny = (y - sh * 0.5) / (sh * 0.5);

        const idx = (y * sw + x) * 4;
        const lum = 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];

        const idxR = (y * sw + (x + 2)) * 4;
        const idxD = ((y + 2) * sw + x) * 4;
        const lumR = 0.299 * data[idxR] + 0.587 * data[idxR + 1] + 0.114 * data[idxR + 2];
        const lumD = 0.299 * data[idxD] + 0.587 * data[idxD + 1] + 0.114 * data[idxD + 2];
        const edge = Math.abs(lum - lumR) + Math.abs(lum - lumD);

        if (edge > 16 || lum > 45) {
          const jx = (Math.random() - 0.5) * 2.2;
          const jy = (Math.random() - 0.5) * 2.2;
          fullDronePts.push({
            x: cx + nx * (faceBox * 0.48) + jx,
            y: faceY + ny * (faceBox * 0.48) + jy,
            color: edge > 28 ? "#fffbeb" : (lum > 155 ? "#fde68a" : "#fbcfe8")
          });
        }
      }
    }

    const total = 1150;
    const drones = Array.from({ length: total }, (_, i) => {
      const np = namePts[i % Math.max(1, namePts.length)] || { x: cx, y: textY, progress: 0 };
      const faceIndex = Math.floor((i / total) * fullDronePts.length) % Math.max(1, fullDronePts.length);
      const cp = fullDronePts[faceIndex] || { x: cx, y: faceY, color: "#fbcfe8" };

      const angle = (i / total) * Math.PI * 2;
      const rad = ringR * (0.65 + 0.35 * ((i % 5) / 5));
      const fillOrder = ((i * 37) % total) / total;

      return {
        x: cx + (Math.random() - 0.5) * (W * 0.65),
        y: H + 12 + Math.random() * 22,
        vx: 0,
        vy: 0,
        angle,
        rad,
        fillOrder,
        flowSeed: (i % 19) * 0.37,
        shimmerPhase: Math.random() * Math.PI * 2,
        nx: np.x,
        ny: np.y,
        nProg: np.progress,
        cx: cp.x,
        cy: cp.y,
        cColor: cp.color,
        baseColor: i % 3 === 0 ? "#fde68a" : "#fbcfe8"
      };
    });

    let frame = 0;
    let portraitAlpha = 0;

    function render() {
      if (activePage !== 4) return;
      drawSky();
      frame++;

      const nameReveal = frame < 120 ? 0 : Math.min(1.05, (frame - 120) / 90);
      const faceFillProgress = frame < 360 ? 0 : Math.min(1.05, (frame - 360) / 220);

      if (frame > 480 && portraitAlpha < 0.65) {
        portraitAlpha += 0.006;
      }

      if (portraitAlpha > 0) {
        ctx.save();
        ctx.globalAlpha = portraitAlpha;
        ctx.drawImage(
          cleanPortrait,
          cx - faceBox * 0.48,
          faceY - faceBox * 0.48,
          faceBox * 0.96,
          faceBox * 0.96
        );

        if (pointer.active && frame >= 360) {
          ctx.globalCompositeOperation = "destination-out";
          const holeGrad = ctx.createRadialGradient(
            pointer.x, pointer.y, pointer.radius * 0.1,
            pointer.x, pointer.y, pointer.radius * 0.85
          );
          holeGrad.addColorStop(0, "rgba(0, 0, 0, 0.78)");
          holeGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
          ctx.fillStyle = holeGrad;
          ctx.beginPath();
          ctx.arc(pointer.x, pointer.y, pointer.radius * 0.85, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      drones.forEach(d => {
        d.angle += 0.02;
        d.shimmerPhase += 0.08;
        const roundX = cx + Math.cos(d.angle) * d.rad;
        const roundY = ringY + Math.sin(d.angle) * d.rad;

        let tx = roundX;
        let ty = roundY;
        let col = d.baseColor;
        let pull = 0.055;
        let isTouchingFace = false;
        let isLineSettled = false;

        if (frame < 60) {
          tx = cx + Math.cos(d.angle) * (W * 0.24);
          ty = ringY + 24;
        } else if (frame >= 120 && frame < 360) {
          if (d.nProg <= nameReveal) {
            tx = d.nx;
            ty = d.ny;
            pull = 0.11;
            isLineSettled = true;
          }
        } else if (frame >= 360) {
          if (d.fillOrder <= faceFillProgress) {
            tx = d.cx;
            ty = d.cy;
            col = d.cColor;
            pull = 0.048;

            const distToFace = Math.hypot(d.x - d.cx, d.y - d.cy);
            if (distToFace < 6) {
              isTouchingFace = true;
            }
          } else {
            tx = cx + Math.cos(d.angle + d.fillOrder * 6) * (faceBox * 0.45);
            ty = faceY + Math.sin(d.angle + d.fillOrder * 6) * (faceBox * 0.45);
            pull = 0.032;
          }
        }

        if (pointer.active && frame >= 360) {
          const dx = d.x - pointer.x;
          const dy = d.y - pointer.y;
          const dist = Math.hypot(dx, dy);

          if (dist < pointer.radius && dist > 0.001) {
            const strength = Math.pow(1 - dist / pointer.radius, 1.45);
            const nx = dx / dist;
            const ny = dy / dist;
            const swirl = Math.sin(frame * 0.08 + d.flowSeed) * 0.65;
            const pushForce = strength * (isTouchDevice ? 4.1 : 3.4);
            d.vx += (nx * pushForce - ny * swirl * strength * 2.2) + pointer.vx * strength * 0.45;
            d.vy += (ny * pushForce + nx * swirl * strength * 2.2) + pointer.vy * strength * 0.45;
          }
        }

        d.vx += (tx - d.x) * pull;
        d.vy += (ty - d.y) * pull;
        d.vx *= 0.84;
        d.vy *= 0.84;

        d.x += d.vx;
        d.y += d.vy;

        if (isTouchingFace) {
          const pulse = 0.55 + 0.45 * Math.sin(d.shimmerPhase);
          ctx.beginPath();
          ctx.arc(d.x, d.y, 3.4 * pulse, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(253, 230, 138, 0.22)";
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(d.x, d.y, isTouchingFace ? 1.65 : 1.35, 0, Math.PI * 2);
        ctx.fillStyle = isTouchingFace ? "#fffbeb" : (isLineSettled ? "#fbcfe8" : col);
        ctx.fill();
      });

      pointer.vx *= 0.82;
      pointer.vy *= 0.82;

      droneAnimId = requestAnimationFrame(render);
    }
    render();
  };

  img.onerror = () => {
    ctx.fillStyle = "#fbcfe8";
    ctx.font = "500 13px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Place 'her-photo.jpg' in the same folder", W / 2, H / 2);
  };
}