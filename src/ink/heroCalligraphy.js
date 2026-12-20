// =====================================================================
// Hero Calligraphy Canvas ("portfolio") + Doodle Background Canvas
// Catmull-Rom spline, -45deg italic broad-edge nib, speed-weighted curves
// =====================================================================

const LOGICAL_W = 760;
const LOGICAL_H = 300;
const NIB_ANGLE = -Math.PI / 4; // -45 deg italic nib

function parsePts(str) {
  return str
    .trim()
    .split(/\s+/)
    .map((pair) => {
      const [x, y] = pair.split(',').map(Number);
      return { x, y };
    });
}

// Exact control points from specification
const RAW_STROKES = [
  {
    name: 'portfolio',
    width: 13,
    pts: parsePts(
      '14,212 40,190 62,140 72,116 69,170 64,232 59,284 66,236 71,176 76,146 96,122 122,119 137,142 131,176 107,197 80,192 98,202 130,200 160,178 180,126 160,121 148,150 154,189 178,203 202,189 208,152 196,124 181,122 195,131 222,124 240,106 246,126 263,117 268,146 266,200 284,196 302,166 316,96 322,44 316,108 313,170 319,198 340,202 358,182 376,128 394,62 392,38 378,42 371,84 369,152 366,222 360,282 374,270 381,236 386,206 404,199 426,182 446,124 426,122 414,150 419,189 442,203 465,189 470,152 459,124 445,122 459,131 486,124 506,96 526,56 528,36 515,36 505,66 502,126 502,182 510,200 530,200 548,180 560,148 566,120 564,162 566,196 584,203 604,186 622,124 602,121 590,150 595,189 618,203 641,189 646,152 635,124 621,122 636,130 668,124 700,112'
    ),
  },
  {
    name: 'cross',
    width: 13,
    pts: parsePts('296,96 318,92 343,90'),
  },
  {
    name: 'dot',
    width: 13,
    pts: parsePts('563,85 566,90 569,95'),
  },
  {
    name: 'swoosh',
    width: 5,
    pts: parsePts('700,112 726,140 724,180 706,224 640,248 480,258 300,256 150,250 70,244'),
  },
];

// Catmull-Rom spline sampling
function sampleCatmullRom(pts, samplesPerSegment = 14) {
  if (pts.length < 2) return pts.slice();
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const steps = i === pts.length - 2 ? samplesPerSegment + 1 : samplesPerSegment;
    for (let s = 0; s < steps; s++) {
      const t = s / samplesPerSegment;
      const t2 = t * t;
      const t3 = t2 * t;
      const x =
        0.5 *
        (2 * p1.x +
          (-p0.x + p2.x) * t +
          (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 +
          (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3);
      const y =
        0.5 *
        (2 * p1.y +
          (-p0.y + p2.y) * t +
          (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 +
          (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3);
      out.push({ x, y });
    }
  }
  return out;
}

// Compute weighted progress using length * (1 + turnAngle * 9)
function buildWeightedStroke(raw) {
  const pts = sampleCatmullRom(raw.pts, raw.pts.length < 5 ? 10 : 12);
  const cumWeight = [0];
  let total = 0;

  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1];
    const curr = pts[i];
    const len = Math.hypot(curr.x - prev.x, curr.y - prev.y);
    let turnAngle = 0;
    if (i >= 2) {
      const pp = pts[i - 2];
      const a1 = Math.atan2(prev.y - pp.y, prev.x - pp.x);
      const a2 = Math.atan2(curr.y - prev.y, curr.x - prev.x);
      let d = Math.abs(a2 - a1);
      if (d > Math.PI) d = 2 * Math.PI - d;
      turnAngle = d;
    }
    const w = len * (1 + turnAngle * 9);
    total += Math.max(w, 0.001);
    cumWeight.push(total);
  }

  return {
    name: raw.name,
    width: raw.width,
    pts,
    cumWeight,
    totalWeight: total,
  };
}

// Draw a broad-edge italic nib quad between two points
function drawNibSegment(ctx, a, b, width, color) {
  const dx = Math.cos(NIB_ANGLE) * (width * 0.5);
  const dy = Math.sin(NIB_ANGLE) * (width * 0.5);

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(a.x - dx, a.y - dy);
  ctx.lineTo(a.x + dx, a.y + dy);
  ctx.lineTo(b.x + dx, b.y + dy);
  ctx.lineTo(b.x - dx, b.y - dy);
  ctx.closePath();
  ctx.fill();

  // Thin hairline core to prevent gaps on fast upstrokes
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1.2, width * 0.14);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(a.x, a.y);
  ctx.lineTo(b.x, b.y);
  ctx.stroke();
}

function drawInkBlob(ctx, p, radius, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
  ctx.fill();
}

function renderStrokeUpTo(ctx, stroke, targetWeight, color) {
  const { pts, cumWeight, width } = stroke;
  if (pts.length === 0 || targetWeight <= 0) return pts[0];

  drawInkBlob(ctx, pts[0], Math.max(1.6, width * 0.19), color);

  let lastPoint = pts[0];
  for (let i = 1; i < pts.length; i++) {
    if (cumWeight[i] <= targetWeight) {
      drawNibSegment(ctx, pts[i - 1], pts[i], width, color);
      lastPoint = pts[i];
    } else {
      const segW = cumWeight[i] - cumWeight[i - 1];
      const frac = segW > 0 ? Math.max(0, Math.min(1, (targetWeight - cumWeight[i - 1]) / segW)) : 0;
      const interp = {
        x: pts[i - 1].x + (pts[i].x - pts[i - 1].x) * frac,
        y: pts[i - 1].y + (pts[i].y - pts[i - 1].y) * frac,
      };
      drawNibSegment(ctx, pts[i - 1], interp, width, color);
      lastPoint = interp;
      break;
    }
  }

  if (targetWeight >= stroke.totalWeight) {
    drawInkBlob(ctx, pts[pts.length - 1], Math.max(1.5, width * 0.17), color);
  }
  return lastPoint;
}

export function createHeroController({
  heroEl,
  heroCanvas,
  greetingEl,
  doodleCanvas,
  clearBtn,
  getInkColor,
  onPenMove,
  onIntroComplete,
}) {
  const strokes = RAW_STROKES.map(buildWeightedStroke);
  const totalWordWeight = strokes.reduce((acc, s) => acc + s.totalWeight, 0);
  const ctx = heroCanvas.getContext('2d');
  const doodleCtx = doodleCanvas.getContext('2d');

  // Lock the original intro color once started so cycling ink later doesn't repaint it
  let introInkColor = getInkColor();
  let lastProgress = 0; // 0..1 for the word
  let introDone = false;
  let introTimer = 0;
  let introRAF = 0;
  let greetingText = "hi, i'm mitesh";

  // Timing constants (~8s total intro)
  const GREETING_DURATION = 1600; // ms
  const WORD_DURATION = 6100; // ms
  const GAP_BETWEEN = 250; // ms

  // Doodle state (stored normalized or logical viewport px to survive resize)
  const doodleStrokes = [];
  let activeDoodle = null;
  let isDoodling = false;

  function resizeHeroCanvas() {
    const rect = heroCanvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    heroCanvas.width = Math.round(rect.width * dpr);
    heroCanvas.height = Math.round(rect.height * dpr);
    ctx.setTransform(
      (heroCanvas.width / LOGICAL_W),
      0,
      0,
      (heroCanvas.height / LOGICAL_H),
      0,
      0
    );
    drawWordAt(lastProgress);
  }

  function resizeDoodleCanvas() {
    const rect = heroEl.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    doodleCanvas.width = Math.round(rect.width * dpr);
    doodleCanvas.height = Math.round(rect.height * dpr);
    doodleCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    redrawDoodles();
  }

  function drawWordAt(progress) {
    lastProgress = Math.max(0, Math.min(1, progress));
    ctx.clearRect(0, 0, LOGICAL_W, LOGICAL_H);

    let remaining = lastProgress * totalWordWeight;
    let tip = strokes[0].pts[0];
    let writing = false;

    for (const s of strokes) {
      if (remaining <= 0) break;
      const drawW = Math.min(s.totalWeight, remaining);
      tip = renderStrokeUpTo(ctx, s, drawW, introInkColor);
      remaining -= s.totalWeight;
      writing = drawW < s.totalWeight;
    }

    return { tip, writing };
  }

  function logicalToClient(pt) {
    const rect = heroCanvas.getBoundingClientRect();
    return {
      x: rect.left + (pt.x / LOGICAL_W) * rect.width,
      y: rect.top + (pt.y / LOGICAL_H) * rect.height,
    };
  }

  function getSwooshEndClient() {
    const swoosh = strokes[strokes.length - 1];
    return logicalToClient(swoosh.pts[swoosh.pts.length - 1]);
  }

  function getSwooshEndDoc() {
    const c = getSwooshEndClient();
    return { x: c.x + window.scrollX, y: c.y + window.scrollY };
  }

  function finishIntroImmediately() {
    if (introRAF) cancelAnimationFrame(introRAF);
    introRAF = 0;
    greetingEl.textContent = greetingText;
    drawWordAt(1);
    if (!introDone) {
      introDone = true;
      onIntroComplete?.();
    }
  }

  function startIntro(skipAnimation = false) {
    introInkColor = getInkColor();
    resizeHeroCanvas();
    resizeDoodleCanvas();

    if (skipAnimation) {
      finishIntroImmediately();
      return;
    }

    introTimer = performance.now();
    const tick = (now) => {
      if (introDone) return;
      const elapsed = now - introTimer;

      // Phase 1: "hi, i'm mitesh" char by char
      if (elapsed <= GREETING_DURATION) {
        const p = elapsed / GREETING_DURATION;
        const count = Math.max(1, Math.ceil(p * greetingText.length));
        greetingEl.textContent = greetingText.slice(0, count);

        // Move pen along greeting baseline
        const gRect = greetingEl.getBoundingClientRect();
        const px = gRect.left + gRect.width * (0.12 + 0.76 * p);
        const py = gRect.top + gRect.height * 0.72 + Math.sin(p * Math.PI * 10) * 3;
        onPenMove?.(px, py, true);
      } else {
        greetingEl.textContent = greetingText;
      }

      // Phase 2: "portfolio" word + cross + dot + swoosh
      const wordStart = GREETING_DURATION + GAP_BETWEEN;
      if (elapsed >= wordStart) {
        const wordElapsed = elapsed - wordStart;
        const p = Math.min(1, wordElapsed / WORD_DURATION);
        const { tip } = drawWordAt(p);
        const client = logicalToClient(tip);
        onPenMove?.(client.x, client.y, p < 1);

        if (p >= 1) {
          introDone = true;
          onIntroComplete?.();
          return;
        }
      }

      introRAF = requestAnimationFrame(tick);
    };

    introRAF = requestAnimationFrame(tick);
  }

  // ---------------- Hero Doodling (Desktop Pointer/Stylus) ----------------
  function redrawDoodles() {
    const rect = heroEl.getBoundingClientRect();
    doodleCtx.clearRect(0, 0, rect.width, rect.height);
    for (const stroke of doodleStrokes) {
      if (stroke.pts.length < 2) continue;
      drawInkBlob(doodleCtx, stroke.pts[0], 1.5, stroke.color);
      for (let i = 1; i < stroke.pts.length; i++) {
        drawNibSegment(doodleCtx, stroke.pts[i - 1], stroke.pts[i], 8, stroke.color);
      }
      drawInkBlob(doodleCtx, stroke.pts[stroke.pts.length - 1], 1.3, stroke.color);
    }
  }

  function pointerToHero(e) {
    const rect = heroEl.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  }

  function onPointerDown(e) {
    // Only draw with mouse/pen (avoid blocking mobile scroll touch)
    if (e.pointerType === 'touch') return;
    if (e.button !== 0) return;
    if (!introDone) finishIntroImmediately();

    isDoodling = true;
    doodleCanvas.setPointerCapture?.(e.pointerId);
    const p = pointerToHero(e);
    activeDoodle = { color: getInkColor(), pts: [p] };
    doodleStrokes.push(activeDoodle);
    drawInkBlob(doodleCtx, p, 1.8, activeDoodle.color);
    clearBtn.classList.add('is-visible');
    onPenMove?.(e.clientX, e.clientY, true, true);
  }

  function onPointerMove(e) {
    if (!isDoodling || !activeDoodle) return;
    const p = pointerToHero(e);
    const prev = activeDoodle.pts[activeDoodle.pts.length - 1];
    if (Math.hypot(p.x - prev.x, p.y - prev.y) < 1.5) return;
    activeDoodle.pts.push(p);
    drawNibSegment(doodleCtx, prev, p, 8, activeDoodle.color);
    onPenMove?.(e.clientX, e.clientY, true, true);
  }

  function onPointerUp(e) {
    if (!isDoodling) return;
    isDoodling = false;
    activeDoodle = null;
    doodleCanvas.releasePointerCapture?.(e.pointerId);
    onPenMove?.(e.clientX, e.clientY, false, false);
  }

  function clearDoodles() {
    doodleStrokes.length = 0;
    const rect = heroEl.getBoundingClientRect();
    doodleCtx.clearRect(0, 0, rect.width, rect.height);
    clearBtn.classList.remove('is-visible');
  }

  doodleCanvas.addEventListener('pointerdown', onPointerDown);
  doodleCanvas.addEventListener('pointermove', onPointerMove);
  doodleCanvas.addEventListener('pointerup', onPointerUp);
  doodleCanvas.addEventListener('pointercancel', onPointerUp);
  clearBtn.addEventListener('click', clearDoodles);

  function setInkColor(nextColor) {
    if (!nextColor || nextColor === introInkColor) return;
    introInkColor = nextColor;
    // Brief subtle opacity fade so the canvas word shifts ink smoothly
    heroCanvas.classList.add('is-ink-shifting');
    requestAnimationFrame(() => {
      drawWordAt(lastProgress);
      setTimeout(() => {
        heroCanvas.classList.remove('is-ink-shifting');
      }, 180);
    });
  }

  return {
    startIntro,
    finishIntroImmediately,
    setInkColor,
    isIntroDone: () => introDone,
    isDoodling: () => isDoodling,
    resize: () => {
      resizeHeroCanvas();
      resizeDoodleCanvas();
    },
    getSwooshEndDoc,
  };
}
