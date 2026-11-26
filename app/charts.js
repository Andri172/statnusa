// StatNusa charts: small canvas drawings, no library.
//
// Each function takes a canvas that CSS has already sized, scales it for the
// display's pixel ratio, and draws in the site's navy and red.

const NAVY = '#14264a';
const RED = '#c8102e';
const MUTED = '#68707d';

function prepare(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = Math.max(1, Math.round(rect.width * dpr));
  canvas.height = Math.max(1, Math.round(rect.height * dpr));
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  return { ctx, w: rect.width, h: rect.height };
}

// Tiny line for the indicator cards.
export function sparkline(canvas, series, color = NAVY) {
  const { ctx, w, h } = prepare(canvas);
  const min = Math.min(...series), max = Math.max(...series);
  const span = max - min || 1;
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  series.forEach((v, i) => {
    const x = 2 + ((w - 4) * i) / (series.length - 1);
    const y = 3 + (h - 6) * (1 - (v - min) / span);
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  });
  ctx.stroke();
}

// Vertical bars with labels under each and the value on top.
export function barChart(canvas, points, { color = NAVY, format = (v) => v } = {}) {
  const { ctx, w, h } = prepare(canvas);
  const max = Math.max(...points.map((p) => p.v)) * 1.15;
  const padB = 20, padT = 18;
  const plotH = h - padB - padT;
  const slot = w / points.length;
  const barW = Math.min(44, slot * 0.58);
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'center';
  points.forEach((p, i) => {
    const cx = slot * i + slot / 2;
    const bh = (p.v / max) * plotH;
    ctx.fillStyle = p.color || color;
    ctx.beginPath();
    ctx.roundRect(cx - barW / 2, padT + plotH - bh, barW, bh, [4, 4, 0, 0]);
    ctx.fill();
    ctx.fillStyle = NAVY;
    ctx.font = '600 11px system-ui, sans-serif';
    ctx.fillText(format(p.v), cx, padT + plotH - bh - 5);
    ctx.fillStyle = MUTED;
    ctx.font = '11px system-ui, sans-serif';
    ctx.fillText(p.label, cx, h - 6);
  });
}

// Line chart with dots and a zero line when negatives are present.
export function lineChart(canvas, points, { color = RED, format = (v) => v } = {}) {
  const { ctx, w, h } = prepare(canvas);
  const values = points.map((p) => p.v);
  const min = Math.min(0, ...values);
  const max = Math.max(...values) * 1.15;
  const padB = 20, padT = 16, padL = 18, padR = 18;
  const plotH = h - padB - padT, plotW = w - padL - padR;
  const x = (i) => padL + (plotW * i) / (points.length - 1);
  const y = (v) => padT + plotH - ((v - min) / (max - min)) * plotH;
  if (min < 0) {
    ctx.strokeStyle = '#d8dce2';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(padL, y(0)); ctx.lineTo(w - padR, y(0)); ctx.stroke();
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  points.forEach((p, i) => (i === 0 ? ctx.moveTo(x(i), y(p.v)) : ctx.lineTo(x(i), y(p.v))));
  ctx.stroke();
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'center';
  points.forEach((p, i) => {
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.arc(x(i), y(p.v), 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = NAVY;
    ctx.font = '600 11px system-ui, sans-serif';
    ctx.fillText(format(p.v), x(i), y(p.v) - 8);
    ctx.fillStyle = MUTED;
    ctx.font = '11px system-ui, sans-serif';
    ctx.fillText(p.label, x(i), h - 6);
  });
}

// Donut of shares, with the biggest share called out in the middle.
export function donutChart(canvas, parts, centerLabel) {
  const { ctx, w, h } = prepare(canvas);
  const total = parts.reduce((n, p) => n + p.share, 0);
  const cx = w / 2, cy = h / 2, r = Math.min(w, h) / 2 - 6, inner = r * 0.62;
  let angle = -Math.PI / 2;
  for (const p of parts) {
    const sweep = (p.share / total) * Math.PI * 2;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(cx, cy, r, angle, angle + sweep);
    ctx.arc(cx, cy, inner, angle + sweep, angle, true);
    ctx.closePath();
    ctx.fill();
    angle += sweep;
  }
  ctx.fillStyle = NAVY;
  ctx.textAlign = 'center';
  ctx.font = '600 14px system-ui, sans-serif';
  ctx.fillText(centerLabel, cx, cy + 5);
}
