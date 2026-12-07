// The lighthouse room: curved stone wall, a sea window, the great lamp on its
// pedestal, the keeper's desk, the door out, Morrow on the sill and the
// lamplighter themself. Painted with canvas shapes only, no image files.
import { state } from './state.js';
import { vgrad, rgrad, roundRect, glow, speckle, silhouetteFigure, glint } from './paint.js';

export function draw(ctx, t) {
  const lit = state.flags.lampLit;
  drawWall(ctx, lit);
  drawWindow(ctx, t);
  drawFloor(ctx);
  drawDoor(ctx);
  drawLamp(ctx, t, lit);
  drawDesk(ctx);
  drawGull(ctx, t);
  drawKeeper(ctx, t, lit);
  drawDust(ctx, t, lit);
  if (lit) drawBeam(ctx, t);
  drawGlints(ctx, t);
}

function drawBeam(ctx, t) {
  // the great light swinging out through the window, slow as a breath
  const sway = Math.sin(t * 0.5) * 0.12;
  ctx.save();
  ctx.translate(532, 272);
  ctx.rotate(-0.5 + sway);
  const g = ctx.createLinearGradient(0, 0, 760, 0);
  g.addColorStop(0, 'rgba(255, 224, 160, 0.34)');
  g.addColorStop(0.6, 'rgba(255, 214, 140, 0.12)');
  g.addColorStop(1, 'rgba(255, 214, 140, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(0, -14);
  ctx.lineTo(760, -120);
  ctx.lineTo(760, 110);
  ctx.lineTo(0, 14);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawWall(ctx, lit) {
  ctx.fillStyle = '#0c0f16';
  ctx.fillRect(0, 0, 1280, 720);
  // the curved stone drum, warm near the lamp and cold at the edges
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, 720);
  ctx.lineTo(0, 60);
  ctx.quadraticCurveTo(640, -120, 1280, 60);
  ctx.lineTo(1280, 720);
  ctx.closePath();
  ctx.clip();
  ctx.fillStyle = rgrad(ctx, 560, 330, 80, 900, [
    [0, lit ? 'rgba(126, 88, 44, 0.95)' : 'rgba(92, 70, 48, 0.9)'],
    [0.5, 'rgba(44, 40, 42, 0.95)'],
    [1, 'rgba(10, 12, 18, 1)'],
  ]);
  ctx.fillRect(0, 0, 1280, 720);
  // stone courses, gently curved to follow the drum
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.28)';
  ctx.lineWidth = 2;
  for (let row = 0; row < 10; row++) {
    const y = 40 + row * 56;
    ctx.beginPath();
    ctx.moveTo(0, y + 20);
    ctx.quadraticCurveTo(640, y - 30, 1280, y + 20);
    ctx.stroke();
    const off = row % 2 ? 60 : 0;
    for (let col = 0; col < 11; col++) {
      const x = col * 120 + off;
      const yy = y + 20 - 26 * Math.sin((x / 1280) * Math.PI);
      ctx.beginPath();
      ctx.moveTo(x, yy);
      ctx.lineTo(x, yy + 52);
      ctx.stroke();
    }
  }
  speckle(ctx, 0, 0, 1280, 720, 900, 'rgba(255, 240, 220, 0.05)', 13, 1.6);
  ctx.restore();
}

function drawWindow(ctx, t) {
  // an arched window onto the harbour dusk, the sea a thin band of light
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(998, 300);
  ctx.lineTo(998, 150);
  ctx.quadraticCurveTo(1088, 20, 1180, 150);
  ctx.lineTo(1180, 300);
  ctx.closePath();
  ctx.clip();
  ctx.fillStyle = vgrad(ctx, 0, 60, 0, 300, [
    [0, '#1b2b4a'], [0.55, '#4a4a6e'], [0.75, '#a06a5a'], [1, '#2a3444'],
  ]);
  ctx.fillRect(980, 60, 220, 260);
  // sea
  ctx.fillStyle = 'rgba(24, 40, 52, 0.9)';
  ctx.fillRect(980, 238, 220, 70);
  for (let i = 0; i < 5; i++) {
    ctx.strokeStyle = `rgba(200, 170, 130, ${0.10 + i * 0.03})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    const yy = 244 + i * 10 + Math.sin(t * 0.8 + i) * 2;
    ctx.moveTo(990, yy);
    ctx.quadraticCurveTo(1080, yy - 3, 1170, yy);
    ctx.stroke();
  }
  // a star or two and the moon low over the water
  ctx.fillStyle = 'rgba(240, 230, 200, 0.85)';
  ctx.beginPath(); ctx.arc(1140, 110, 14, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(240, 230, 200, 0.20)';
  ctx.beginPath(); ctx.arc(1140, 110, 26, 0, Math.PI * 2); ctx.fill();
  for (const [sx, sy] of [[1030, 100], [1058, 130], [1010, 160], [1120, 160]]) {
    ctx.fillStyle = `rgba(255, 250, 230, ${0.5 + 0.3 * Math.sin(t + sx)})`;
    ctx.fillRect(sx, sy, 2, 2);
  }
  ctx.restore();
  // the mullion and sill
  ctx.strokeStyle = 'rgba(10, 10, 14, 0.9)';
  ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(1088, 40); ctx.lineTo(1088, 300); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(998, 200); ctx.lineTo(1180, 200); ctx.stroke();
  ctx.fillStyle = '#1c1a18';
  roundRect(ctx, 980, 292, 220, 16, 4); ctx.fill();
}

function drawFloor(ctx) {
  ctx.fillStyle = vgrad(ctx, 0, 496, 0, 640, [[0, '#241a12'], [1, '#0e0b08']]);
  ctx.fillRect(0, 496, 1280, 144);
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.45)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 14; i++) {
    const x = i * 96;
    ctx.beginPath();
    ctx.moveTo(640 + (x - 640) * 0.5, 496);
    ctx.lineTo(x, 640);
    ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(0, 552); ctx.lineTo(1280, 552); ctx.stroke();
  // a worn rug under the keeper
  ctx.fillStyle = 'rgba(96, 42, 36, 0.55)';
  ctx.beginPath(); ctx.ellipse(700, 560, 220, 24, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(214, 176, 106, 0.25)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(700, 560, 200, 18, 0, 0, Math.PI * 2); ctx.stroke();
}

function drawDoor(ctx) {
  // a plank door in an iron frame, the way out to the dock
  ctx.save();
  ctx.fillStyle = '#12100e';
  roundRect(ctx, 36, 172, 184, 330, 8); ctx.fill();
  ctx.fillStyle = vgrad(ctx, 0, 180, 0, 500, [[0, '#3a2a1e'], [1, '#241a12']]);
  roundRect(ctx, 48, 184, 160, 306, 6); ctx.fill();
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.5)';
  ctx.lineWidth = 3;
  for (let i = 1; i < 5; i++) {
    ctx.beginPath(); ctx.moveTo(48 + i * 32, 184); ctx.lineTo(48 + i * 32, 490); ctx.stroke();
  }
  // iron bands and ring handle
  ctx.fillStyle = '#2a2a2c';
  ctx.fillRect(48, 236, 160, 12);
  ctx.fillRect(48, 424, 160, 12);
  ctx.strokeStyle = '#3c3a36';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(176, 352, 16, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#2a2824';
  ctx.beginPath(); ctx.arc(176, 352, 7, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawLamp(ctx, t, lit) {
  const cx = 532, base = 442;
  ctx.save();
  // pedestal and column
  ctx.fillStyle = '#3a3026';
  ctx.beginPath(); ctx.ellipse(cx, base, 96, 22, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#4c3e2c';
  roundRect(ctx, cx - 26, base - 96, 52, 100, 8); ctx.fill();
  ctx.fillStyle = '#6a563c';
  roundRect(ctx, cx - 40, base - 108, 80, 16, 6); ctx.fill();
  // the glass housing on top
  ctx.fillStyle = 'rgba(180, 200, 210, 0.16)';
  ctx.beginPath();
  ctx.moveTo(cx - 54, base - 112);
  ctx.lineTo(cx - 44, base - 232);
  ctx.lineTo(cx + 44, base - 232);
  ctx.lineTo(cx + 54, base - 112);
  ctx.closePath();
  ctx.fill();
  // fresnel rings
  ctx.strokeStyle = 'rgba(190, 210, 220, 0.28)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.ellipse(cx, base - 160 - i * 14, 46 - i * 2, 10, 0, 0, Math.PI);
    ctx.stroke();
  }
  // the wick and its flame
  ctx.fillStyle = '#2a2420';
  ctx.fillRect(cx - 6, base - 152, 12, 40);
  if (lit) {
    glow(ctx, cx, base - 168, 220, 'rgba(255, 196, 96, 0.55)');
    const f = 1 + Math.sin(t * 7) * 0.08;
    ctx.fillStyle = '#ffd27a';
    ctx.beginPath();
    ctx.ellipse(cx, base - 170, 10 * f, 22 * f, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff4d0';
    ctx.beginPath();
    ctx.ellipse(cx, base - 166, 4 * f, 10 * f, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (state.flags.lampOiled) {
    // an oily sheen on the wick
    ctx.fillStyle = 'rgba(150, 140, 90, 0.6)';
    ctx.beginPath(); ctx.ellipse(cx, base - 148, 8, 10, 0, 0, Math.PI * 2); ctx.fill();
  }
  // brass cap and finial
  ctx.fillStyle = '#7a6238';
  ctx.beginPath();
  ctx.moveTo(cx - 52, base - 232);
  ctx.lineTo(cx, base - 262);
  ctx.lineTo(cx + 52, base - 232);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath(); ctx.arc(cx, base - 266, 6, 0, Math.PI * 2); ctx.fill();
  // a little brass plate at the base
  ctx.fillStyle = 'rgba(214, 176, 106, 0.7)';
  roundRect(ctx, cx - 22, base - 84, 44, 18, 3); ctx.fill();
  ctx.restore();
}

function drawDesk(ctx) {
  ctx.save();
  // table top
  ctx.fillStyle = '#33251a';
  roundRect(ctx, 900, 380, 340, 22, 5); ctx.fill();
  ctx.fillStyle = '#261a12';
  ctx.fillRect(918, 402, 14, 118);
  ctx.fillRect(1208, 402, 14, 118);
  // the drawer
  ctx.fillStyle = state.flags.drawerOpen ? '#120e0a' : '#3d2c1d';
  roundRect(ctx, 950, 422, 220, 56, 5); ctx.fill();
  if (!state.flags.drawerOpen) {
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.45)';
    ctx.lineWidth = 2;
    roundRect(ctx, 950, 422, 220, 56, 5); ctx.stroke();
    ctx.fillStyle = '#d6b06a';
    roundRect(ctx, 1044, 441, 30, 22, 4); ctx.fill();
    ctx.fillStyle = '#1a1408';
    ctx.beginPath(); ctx.arc(1059, 449, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(1057, 449, 4, 9);
  } else {
    // an open drawer, its matches gone
    ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
    roundRect(ctx, 958, 430, 204, 40, 3); ctx.fill();
  }
  // papers, inkwell and a cold candle on the desk
  ctx.fillStyle = 'rgba(226, 214, 186, 0.85)';
  ctx.beginPath();
  ctx.moveTo(946, 378); ctx.lineTo(1010, 372); ctx.lineTo(1016, 384); ctx.lineTo(952, 390); ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(226, 214, 186, 0.6)';
  ctx.beginPath();
  ctx.moveTo(1090, 374); ctx.lineTo(1146, 376); ctx.lineTo(1142, 388); ctx.lineTo(1086, 386); ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#1c2830';
  roundRect(ctx, 1170, 356, 26, 26, 4); ctx.fill();
  ctx.fillStyle = '#e8e0c8';
  roundRect(ctx, 1152, 362, 12, 22, 3); ctx.fill();
  ctx.restore();
}

function drawGull(ctx, t) {
  // Morrow on the sill: body, folded wing, head with a bright eye
  const bob = Math.sin(t * 1.6) * 2;
  ctx.save();
  ctx.translate(1104, 276 + bob);
  ctx.fillStyle = '#e8e4da';
  ctx.beginPath(); ctx.ellipse(0, 0, 30, 20, -0.15, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#c8c2b4';
  ctx.beginPath(); ctx.ellipse(-6, 2, 18, 10, -0.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8e4da';
  ctx.beginPath(); ctx.arc(20, -16, 11, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#d6a04a';
  ctx.beginPath();
  ctx.moveTo(30, -14); ctx.lineTo(40, -10); ctx.lineTo(30, -6); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#141414';
  ctx.beginPath(); ctx.arc(23, -19, 2.4, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#d6a04a';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-4, 18); ctx.lineTo(-6, 30); ctx.moveTo(6, 18); ctx.lineTo(6, 30); ctx.stroke();
  ctx.restore();
}

function drawKeeper(ctx, t, lit) {
  const breathe = Math.sin(t * 1.2) * 2;
  // a soft backlight separates the dark figure from the dark wall
  glow(ctx, 700, 430 + breathe, 130, 'rgba(255, 180, 90, 0.10)');
  silhouetteFigure(ctx, 700, 352 + breathe, 0.98,
    lit ? 'rgba(255, 214, 140, 0.95)' : 'rgba(214, 172, 118, 0.7)',
    'rgba(14, 13, 16, 0.96)');
  // a small lantern held low in the left hand
  ctx.save();
  ctx.translate(676, 452);
  ctx.strokeStyle = 'rgba(12,12,16,0.9)';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(0, 6); ctx.stroke();
  ctx.fillStyle = 'rgba(255, 190, 90, 0.85)';
  roundRect(ctx, -8, 6, 16, 20, 3); ctx.fill();
  glow(ctx, 0, 16, 46, 'rgba(255, 190, 90, 0.35)');
  ctx.restore();
}

function drawDust(ctx, t, lit) {
  ctx.save();
  for (let i = 0; i < 26; i++) {
    const x = 300 + ((i * 137 + t * 9) % 700);
    const y = 180 + ((i * 67 + Math.sin(t * 0.6 + i) * 30) % 340);
    const a = 0.10 + 0.10 * Math.sin(t * 1.4 + i * 2);
    ctx.fillStyle = `rgba(255, 220, 160, ${lit ? a * 2 : a})`;
    ctx.beginPath(); ctx.arc(x, y, 1.4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

function drawGlints(ctx, t) {
  // a sparkle on each thing that answers, so usable hotspots read as usable
  glint(ctx, 532, 210, t);
  glint(ctx, 1060, 480, t + 2);
  glint(ctx, 196, 420, t + 4);
  glint(ctx, 1150, 300, t + 1);
}
