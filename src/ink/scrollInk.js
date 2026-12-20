// =====================================================================
// Continuous Scroll-Linked SVG Ink Layer
// One full-document SVG overlay connecting Hero -> About -> Process -> Work -> Contact
// Preserves original stroke colours on ink-bottle dip; rebuilds cleanly on resize
// =====================================================================

import { PROCESS_ICON_PATHS } from './props.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

function createPath(d, width = 2.6, opacity = 1) {
  const el = document.createElementNS(SVG_NS, 'path');
  el.setAttribute('d', d);
  el.setAttribute('stroke-width', String(width));
  el.setAttribute('stroke-opacity', String(opacity));
  return el;
}

// Convert element bounding box to page-relative coordinates inside #page
function rectInPage(el, pageRect) {
  const r = el.getBoundingClientRect();
  return {
    left: r.left - pageRect.left,
    right: r.right - pageRect.left,
    top: r.top - pageRect.top,
    bottom: r.bottom - pageRect.top,
    width: r.width,
    height: r.height,
    cx: r.left - pageRect.left + r.width / 2,
    cy: r.top - pageRect.top + r.height / 2,
  };
}

// Wobbly hand-drawn 1.12x loop circle path
function makeWobblyCircle(cx, cy, r) {
  const pts = [];
  const totalAngle = Math.PI * 2 * 1.12;
  const steps = 28;
  for (let i = 0; i <= steps; i++) {
    const a = -Math.PI * 0.65 + (i / steps) * totalAngle;
    const wobble = 1 + Math.sin(i * 1.9) * 0.055 + Math.cos(i * 3.1) * 0.03;
    const rx = r * wobble;
    const ry = r * (wobble - 0.018);
    pts.push(`${(cx + Math.cos(a) * rx).toFixed(1)},${(cy + Math.sin(a) * ry).toFixed(1)}`);
  }
  return `M ${pts[0]} ` + pts.slice(1).map((p) => `L ${p}`).join(' ');
}

// Wobbly hand-drawn oval around a button
function makeButtonLoop(rect) {
  const cx = rect.cx;
  const cy = rect.cy;
  const rx = rect.width * 0.56 + 10;
  const ry = rect.height * 0.56 + 9;
  const pts = [];
  const totalAngle = Math.PI * 2 * 1.09;
  const steps = 32;
  for (let i = 0; i <= steps; i++) {
    const a = -Math.PI * 0.8 + (i / steps) * totalAngle;
    const wob = 1 + Math.sin(i * 2.1) * 0.035;
    pts.push(`${(cx + Math.cos(a) * rx * wob).toFixed(1)},${(cy + Math.sin(a) * ry * wob).toFixed(1)}`);
  }
  return `M ${pts[0]} ` + pts.slice(1).map((p) => `L ${p}`).join(' ');
}

// Quick hand-drawn check tick
function makeTickPath(cx, cy) {
  return `M ${(cx - 10).toFixed(1)},${(cy + 2).toFixed(1)} L ${(cx - 2).toFixed(1)},${(cy + 10).toFixed(1)} L ${(cx + 13).toFixed(1)},${(cy - 9).toFixed(1)}`;
}

// Small single-stroke heart
function makeHeartPath(cx, cy, s = 13) {
  return [
    `M ${cx.toFixed(1)},${(cy + s * 0.72).toFixed(1)}`,
    `C ${(cx - s * 1.15).toFixed(1)},${(cy + s * 0.05).toFixed(1)} ${(cx - s * 1.05).toFixed(1)},${(cy - s * 0.92).toFixed(1)} ${cx.toFixed(1)},${(cy - s * 0.34).toFixed(1)}`,
    `C ${(cx + s * 1.05).toFixed(1)},${(cy - s * 0.92).toFixed(1)} ${(cx + s * 1.15).toFixed(1)},${(cy + s * 0.05).toFixed(1)} ${cx.toFixed(1)},${(cy + s * 0.72).toFixed(1)}`,
  ].join(' ');
}

// Gentle S-curve thread between two points
function makeThread(x1, y1, x2, y2, sway = 48) {
  const my = (y1 + y2) / 2;
  const c1x = x1 + (x2 - x1) * 0.25 + sway;
  const c2x = x2 - (x2 - x1) * 0.25 - sway * 0.6;
  return `M ${x1.toFixed(1)},${y1.toFixed(1)} C ${c1x.toFixed(1)},${(y1 + (my - y1) * 0.7).toFixed(1)} ${c2x.toFixed(1)},${(my + (y2 - my) * 0.3).toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`;
}

// Hand-drawn underline with slight curve
function makeUnderline(left, right, y, drop = 4) {
  const mid = (left + right) / 2;
  return `M ${left.toFixed(1)},${y.toFixed(1)} Q ${mid.toFixed(1)},${(y + drop).toFixed(1)} ${right.toFixed(1)},${(y - 1).toFixed(1)}`;
}

export function createScrollInkLayer({
  pageEl,
  svgEl,
  heroController,
  getInkColor,
  waxSealEl,
}) {
  let segments = []; // { el, length, startY, endY, color, drawn, onProgress }
  let totalScrollSpan = 1;
  let lastProgressRatio = 0;

  function clearOverlay() {
    while (svgEl.firstChild) svgEl.removeChild(svgEl.firstChild);
    segments = [];
  }

  function addSegment(pathEl, options = {}) {
    svgEl.appendChild(pathEl);
    const length = Math.max(1, pathEl.getTotalLength());
    pathEl.style.strokeDasharray = `${length}`;
    pathEl.style.strokeDashoffset = `${length}`;
    const initialColor = options.color || getInkColor();
    pathEl.setAttribute('stroke', initialColor);

    const seg = {
      el: pathEl,
      length,
      startY: options.startY ?? 0,
      endY: options.endY ?? 100,
      color: initialColor,
      hasDrawn: false,
      group: options.group || null,
      onUpdate: options.onUpdate || null,
    };
    segments.push(seg);
    return seg;
  }

  function buildPaths(preserveProgress = false) {
    const prevColors = preserveProgress ? segments.map((s) => (s.hasDrawn ? s.color : null)) : [];
    const prevRatio = lastProgressRatio;

    clearOverlay();

    const pageRect = pageEl.getBoundingClientRect();
    const docW = pageRect.width;
    const docH = pageEl.scrollHeight;
    svgEl.setAttribute('viewBox', `0 0 ${docW} ${docH}`);
    svgEl.setAttribute('width', `${docW}`);
    svgEl.setAttribute('height', `${docH}`);

    // Anchor elements
    const aboutTitle = document.getElementById('aboutTitle');
    const aboutReveal = document.querySelector('[data-reveal="about"]');
    const processTitle = document.getElementById('processTitle');
    const workTitle = document.getElementById('workTitle');
    const contactTitle = document.getElementById('contactTitle');
    const contactBtn = document.getElementById('contactBtn');

    if (!aboutTitle || !processTitle || !workTitle || !contactTitle || !contactBtn) return;

    const rAbout = rectInPage(aboutTitle, pageRect);
    const rProcess = rectInPage(processTitle, pageRect);
    const rWork = rectInPage(workTitle, pageRect);
    const rContact = rectInPage(contactTitle, pageRect);
    const rContactBtn = rectInPage(contactBtn, pageRect);

    // Build inline process icons cleanly inside their slots (drawn via stroke-dashoffset)
    document.querySelectorAll('[data-step-icon]').forEach((slot) => {
      const key = slot.getAttribute('data-step-icon');
      const paths = PROCESS_ICON_PATHS[key] || [];
      slot.innerHTML = '';
      const iconSvg = document.createElementNS(SVG_NS, 'svg');
      iconSvg.setAttribute('viewBox', '0 0 44 44');
      iconSvg.setAttribute('fill', 'none');
      iconSvg.setAttribute('stroke', 'currentColor');
      iconSvg.setAttribute('stroke-width', '2.2');
      iconSvg.setAttribute('stroke-linecap', 'round');
      iconSvg.setAttribute('stroke-linejoin', 'round');
      paths.forEach((d) => {
        const p = document.createElementNS(SVG_NS, 'path');
        p.setAttribute('d', d);
        iconSvg.appendChild(p);
      });
      slot.appendChild(iconSvg);
    });

    // Helper: schedule a segment with page Y range matching its actual geometry
    const rawItems = [];

    // 1. Hero swoosh end -> About heading underline
    const heroSwoosh = heroController.getSwooshEndDoc();
    const swooshX = heroSwoosh.x - pageRect.left;
    const swooshY = heroSwoosh.y - pageRect.top;

    rawItems.push({
      d: makeThread(swooshX, swooshY, rAbout.left + 8, rAbout.bottom + 8, -32),
      width: 2.2,
      opacity: 0.72,
      weight: 1.0,
      onUpdate: (p) => {
        if (p >= 0.35) aboutReveal?.classList.add('is-revealed');
        else aboutReveal?.classList.remove('is-revealed');
      },
    });
    rawItems.push({
      d: makeUnderline(rAbout.left, rAbout.left + Math.min(rAbout.width, 320), rAbout.bottom + 8, 5),
      width: 3.1,
      opacity: 0.92,
      weight: 0.85,
    });

    // 2. About -> Process heading underline
    rawItems.push({
      d: makeThread(rAbout.left + 120, rAbout.bottom + 14, rProcess.left + 20, rProcess.bottom + 8, 60),
      width: 2.1,
      opacity: 0.65,
      weight: 0.95,
    });
    rawItems.push({
      d: makeUnderline(rProcess.left, rProcess.left + Math.min(rProcess.width, 310), rProcess.bottom + 6, 4),
      width: 3.0,
      opacity: 0.92,
      weight: 0.75,
    });

    // 3. Process 4 zigzag steps (smooth diagonal threads, no vertical jump over text)
    let prevX = rProcess.left + Math.min(rProcess.width * 0.45, 160);
    let prevY = rProcess.bottom + 14;

    const stepEls = Array.from(document.querySelectorAll('.process-step'));
    stepEls.forEach((stepEl, idx) => {
      const badge = stepEl.querySelector('[data-step-circle]');
      const title = stepEl.querySelector('[data-step-title]');
      const iconPaths = Array.from(stepEl.querySelectorAll('[data-step-icon] path'));
      const rBadge = rectInPage(badge, pageRect);
      const rTitle = rectInPage(title, pageRect);
      const isLeftStep = idx % 2 === 0;

      // Connecting curved thread from previous step's badge bottom to current badge top
      const sway = isLeftStep ? -42 : 42;
      rawItems.push({
        d: makeThread(prevX, prevY, rBadge.cx, rBadge.top + 2, sway),
        width: 2.0,
        opacity: 0.58,
        weight: 0.72,
        onUpdate: (p) => {
          if (p > 0.08) stepEl.classList.add('is-active');
          else stepEl.classList.remove('is-active');
        },
      });

      // Wobbly 1.12x loop circle around step number
      rawItems.push({
        d: makeWobblyCircle(rBadge.cx, rBadge.cy, rBadge.width * 0.48),
        width: 2.6,
        opacity: 0.92,
        weight: 0.65,
        onUpdate: (p) => {
          if (p > 0.01) stepEl.classList.add('is-active');
        },
      });

      // Step title underline
      rawItems.push({
        d: makeUnderline(rTitle.left - 2, rTitle.right + 4, rTitle.bottom + 3, 3),
        width: 2.5,
        opacity: 0.88,
        weight: 0.45,
      });

      // Prepare icon paths for stroke-by-stroke reveal
      const iconLens = iconPaths.map((p) => {
        const len = Math.max(1, p.getTotalLength());
        p.style.strokeDasharray = `${len}`;
        p.style.strokeDashoffset = `${len}`;
        return { el: p, len };
      });

      // Invisible guide curve glides smoothly over the icon while strokes draw
      const iconStartX = rTitle.right + 10;
      const iconEndX = rTitle.right + 50;
      const iconMidY = rTitle.top + rTitle.height * 0.5;
      rawItems.push({
        d: `M ${iconStartX.toFixed(1)},${iconMidY.toFixed(1)} Q ${((iconStartX + iconEndX) / 2).toFixed(1)},${(iconMidY - 8).toFixed(1)} ${iconEndX.toFixed(1)},${iconMidY.toFixed(1)}`,
        width: 0.01,
        opacity: 0,
        weight: 0.55,
        onUpdate: (p) => {
          const n = iconLens.length;
          iconLens.forEach((item, i) => {
            const start = i / n;
            const end = (i + 1) / n;
            const local = Math.max(0, Math.min(1, (p - start) / (end - start)));
            item.el.style.strokeDashoffset = `${item.len * (1 - local)}`;
          });
        },
      });

      // Start the next diagonal curve cleanly from the right/bottom side of this step
      // so the pen never cuts straight down over the text body
      const nextStepEl = stepEls[idx + 1];
      if (nextStepEl) {
        const nextBadge = nextStepEl.querySelector('[data-step-circle]');
        const rNextBadge = rectInPage(nextBadge, pageRect);
        const goRight = rNextBadge.cx > rBadge.cx;
        prevX = goRight ? rBadge.right - 4 : rBadge.left + 4;
        prevY = rBadge.bottom + 4;
      } else {
        prevX = rBadge.cx;
        prevY = rBadge.bottom + 6;
      }
    });

    // 4. Process -> Work heading + underline
    rawItems.push({
      d: makeThread(prevX, prevY, rWork.left + 30, rWork.bottom + 10, -45),
      width: 2.1,
      opacity: 0.62,
      weight: 0.9,
    });
    rawItems.push({
      d: makeUnderline(rWork.left, rWork.right + 6, rWork.bottom + 6, 5),
      width: 3.1,
      opacity: 0.94,
      weight: 0.8,
    });

    // 5. Quick ✓ tick above each polaroid project card
    const tickAnchors = Array.from(document.querySelectorAll('[data-tick]'));
    tickAnchors.forEach((anchor) => {
      const rTick = rectInPage(anchor, pageRect);
      rawItems.push({
        d: makeTickPath(rTick.cx, rTick.cy),
        width: 3.0,
        opacity: 0.92,
        weight: 0.36,
      });
    });

    // 6. Work -> Contact heading underline
    rawItems.push({
      d: makeUnderline(rContact.left + 20, rContact.right - 20, rContact.bottom + 6, 4),
      width: 3.0,
      opacity: 0.92,
      weight: 0.8,
    });

    // 7. Curvy arrow from Contact heading to Contact button
    rawItems.push({
      d: `M ${(rContact.cx + 18).toFixed(1)},${(rContact.bottom + 16).toFixed(1)} Q ${(rContact.cx + 46).toFixed(1)},${((rContact.bottom + rContactBtn.top) / 2).toFixed(1)} ${rContactBtn.cx.toFixed(1)},${(rContactBtn.top - 18).toFixed(1)}`,
      width: 2.4,
      opacity: 0.85,
      weight: 0.55,
    });
    rawItems.push({
      d: `M ${(rContactBtn.cx - 8).toFixed(1)},${(rContactBtn.top - 26).toFixed(1)} L ${rContactBtn.cx.toFixed(1)},${(rContactBtn.top - 16).toFixed(1)} L ${(rContactBtn.cx + 9).toFixed(1)},${(rContactBtn.top - 27).toFixed(1)}`,
      width: 2.4,
      opacity: 0.85,
      weight: 0.22,
    });

    // 8. Circle around Contact button
    rawItems.push({
      d: makeButtonLoop(rContactBtn),
      width: 2.6,
      opacity: 0.9,
      weight: 0.78,
    });

    // 9. Small heart beside Contact button -> drops Wax Seal
    rawItems.push({
      d: makeHeartPath(rContactBtn.right + 34, rContactBtn.cy + 4, 13),
      width: 2.4,
      opacity: 0.92,
      weight: 0.55,
      onUpdate: (p) => {
        if (p >= 0.88) waxSealEl?.classList.add('is-stamped');
        else waxSealEl?.classList.remove('is-stamped');
      },
    });

    // Anchor every segment directly to its real document-Y span so the pen
    // always traces the exact curve inside the reader's viewport (no jumping up into navbar)
    const docAnchorY = rawItems.map((item) => {
      const tmp = document.createElementNS(SVG_NS, 'path');
      tmp.setAttribute('d', item.d);
      const len = Math.max(1, tmp.getTotalLength());
      const pStart = tmp.getPointAtLength(0);
      const pEnd = tmp.getPointAtLength(len);
      return { minY: Math.min(pStart.y, pEnd.y), maxY: Math.max(pStart.y, pEnd.y) };
    });

    // Enforce strictly monotonic scroll windows mapped to document height
    let lastEnd = 0;
    const minSpan = 60;
    const firstHeroStart = Math.max(0, (document.querySelector('.hero')?.offsetHeight || 600) * 0.42);

    rawItems.forEach((item, idx) => {
      const pathEl = createPath(item.d, item.width, item.opacity);
      const geom = docAnchorY[idx];
      const targetStart = idx === 0 ? firstHeroStart : Math.max(lastEnd, geom.minY - 80);
      const targetEnd = Math.max(targetStart + minSpan, geom.maxY + 20);
      lastEnd = targetEnd;

      const seg = addSegment(pathEl, {
        startY: targetStart,
        endY: targetEnd,
        color: prevColors[idx] || getInkColor(),
        onUpdate: item.onUpdate,
      });
      if (prevColors[idx]) seg.hasDrawn = true;
    });

    totalScrollSpan = Math.max(1, lastEnd);

    if (preserveProgress) {
      update(prevRatio);
    }
  }

  // Update all SVG strokes for a normalized scroll ratio (0..1)
  // Returns the pen target coordinate in viewport pixels + writing flag
  function update(ratio) {
    const clamped = Math.max(0, Math.min(1, ratio));
    lastProgressRatio = clamped;

    const currentInk = getInkColor();
    const docY = clamped * totalScrollSpan;
    let activeTip = null;
    let isWriting = false;

    for (const seg of segments) {
      const local = (docY - seg.startY) / Math.max(1, seg.endY - seg.startY);
      const p = Math.max(0, Math.min(1, local));

      // Lock stroke color the moment it begins drawing
      if (p > 0.01 && !seg.hasDrawn) {
        seg.hasDrawn = true;
        seg.color = currentInk;
        seg.el.setAttribute('stroke', currentInk);
      } else if (p <= 0.001 && seg.hasDrawn) {
        seg.hasDrawn = false;
      }

      seg.el.style.strokeDashoffset = `${seg.length * (1 - p)}`;
      if (seg.onUpdate) seg.onUpdate(p);

      if (p > 0 && p < 1) {
        const pt = seg.el.getPointAtLength(seg.length * p);
        const svgRect = svgEl.getBoundingClientRect();
        // Exact nib alignment directly on SVG curve coordinate
        activeTip = {
          x: svgRect.left + pt.x,
          y: svgRect.top + pt.y,
        };
        isWriting = true;
      }
    }

    return { activeTip, isWriting };
  }

  function getScrollRatio() {
    // Focal reading line sits cleanly ~56% down the viewport
    // Guaranteed to reach 1.0 by the very bottom of the page
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const t = Math.max(0, Math.min(1, window.scrollY / maxScroll));
    const focalDocY = window.scrollY + window.innerHeight * (0.48 + t * 0.52);
    return Math.max(0, Math.min(1, focalDocY / Math.max(1, totalScrollSpan)));
  }

  function showAllImmediately() {
    update(1);
    document.querySelector('[data-reveal="about"]')?.classList.add('is-revealed');
    document.querySelectorAll('.process-step').forEach((s) => s.classList.add('is-active'));
    waxSealEl?.classList.add('is-stamped');
  }

  function updateInkColor(nextColor) {
    if (!nextColor) return;
    for (const seg of segments) {
      seg.color = nextColor;
      seg.el.setAttribute('stroke', nextColor);
    }
  }

  return {
    buildPaths,
    update,
    updateInkColor,
    getScrollRatio,
    showAllImmediately,
  };
}
