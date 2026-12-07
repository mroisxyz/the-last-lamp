// Shared brushes: small drawing helpers every scene paints with, so the two
// rooms share one palette and one way of shading, glowing and hatching.
export const W = 1280;
export const H = 720;

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

export function vgrad(ctx, x0, y0, x1, y1, stops) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  for (const [at, color] of stops) g.addColorStop(at, color);
  return g;
}

export function rgrad(ctx, x, y, r0, r1, stops) {
  const g = ctx.createRadialGradient(x, y, r0, x, y, r1);
  for (const [at, color] of stops) g.addColorStop(at, color);
  return g;
}

// A soft pool of light: cheap and painterly instead of a hard circle.
export function glow(ctx, x, y, radius, color, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = rgrad(ctx, x, y, 0, radius, [
    [0, color],
    [0.45, color.replace(/[\d.]+\)$/, '0.35)')],
    [1, color.replace(/[\d.]+\)$/, '0)')],
  ]);
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  ctx.restore();
}

// Fine speckle for stone, sand and grain; deterministic so every frame is the same.
export function speckle(ctx, x, y, w, h, count, color, seed = 7, size = 1.4) {
  ctx.save();
  ctx.fillStyle = color;
  let s = seed;
  for (let i = 0; i < count; i++) {
    s = (s * 16807) % 2147483647;
    const px = x + ((s / 2147483647) * w);
    s = (s * 16807) % 2147483647;
    const py = y + ((s / 2147483647) * h);
    s = (s * 16807) % 2147483647;
    const r = 0.4 + (s / 2147483647) * size;
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

// Rim-lit silhouette: a figure reads by its outline, the warm edge telling it
// from the dark around it. Parts are a list of ellipse/blob descriptors.
export function silhouetteFigure(ctx, x, y, scale, rim, fill) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = fill;
  ctx.strokeStyle = rim;
  ctx.lineWidth = 3;
  ctx.lineJoin = 'round';
  // boots
  ctx.beginPath(); ctx.ellipse(-14, 168, 16, 8, -0.1, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(14, 168, 16, 8, 0.1, 0, Math.PI * 2); ctx.fill();
  // coat: a long, tapered shape, the widest at the hem
  ctx.beginPath();
  ctx.moveTo(-16, 60);
  ctx.quadraticCurveTo(-34, 120, -30, 162);
  ctx.lineTo(30, 162);
  ctx.quadraticCurveTo(34, 120, 16, 60);
  ctx.closePath();
  ctx.fill();
  // shoulders and arms
  ctx.beginPath(); ctx.ellipse(0, 66, 26, 14, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(-24, 100, 9, 24, 0.25, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(24, 100, 9, 24, -0.25, 0, Math.PI * 2); ctx.fill();
  // head and cap
  ctx.beginPath(); ctx.arc(0, 32, 18, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, 18, 22, 7, 0, 0, Math.PI * 2); ctx.fill();
  // rim light along the left edge
  ctx.beginPath();
  ctx.moveTo(-13, 20);
  ctx.quadraticCurveTo(-20, 40, -15, 62);
  ctx.quadraticCurveTo(-31, 110, -29, 158);
  ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-16, 10); ctx.quadraticCurveTo(-4, 16, 10, 12); ctx.stroke();
  ctx.restore();
}

// A hand-drawn sparkle on a usable thing: three little strokes that wax and wane.
export function glint(ctx, x, y, t, color = 'rgba(255, 224, 150, 0.95)') {
  const pulse = 0.55 + 0.45 * Math.sin(t * 2.4 + x * 0.05);
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = pulse;
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  const r = 10 + 4 * pulse;
  ctx.beginPath(); ctx.moveTo(-r, 0); ctx.lineTo(r, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -r); ctx.lineTo(0, r); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-r * 0.4, -r * 0.4); ctx.lineTo(r * 0.4, r * 0.4); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-r * 0.4, r * 0.4); ctx.lineTo(r * 0.4, -r * 0.4); ctx.stroke();
  ctx.restore();
}
