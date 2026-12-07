// The dock outside: night over the harbour, the lighthouse tower behind you,
// the oil barrel and the fish bucket on the planks, and the boats below the
// point. Every shape is painted here; nothing is loaded.
import { state } from './state.js';
import { vgrad, roundRect, glow, speckle, silhouetteFigure, glint } from './paint.js';

export function draw(ctx, t) {
  drawSky(ctx, t);
  drawSea(ctx, t);
  drawTower(ctx, t);
  drawPlanks(ctx);
  drawBarrel(ctx);
  drawBucket(ctx);
  drawKeeper(ctx, t);
  drawGlints(ctx, t);
}

function drawSky(ctx, t) {
  ctx.fillStyle = vgrad(ctx, 0, 0, 0, 320, [
    [0, '#070b18'], [0.55, '#152238'], [0.85, '#2b3446'], [1, '#3a3a44'],
  ]);
  ctx.fillRect(0, 0, 1280, 320);
  // stars, a few of them breathing
  for (let i = 0; i < 90; i++) {
    const x = (i * 157.3) % 1280;
    const y = (i * 61.7) % 250;
    const a = 0.25 + 0.45 * Math.abs(Math.sin(t * 0.5 + i));
    ctx.fillStyle = `rgba(235, 230, 210, ${a})`;
    ctx.fillRect(x, y, i % 7 === 0 ? 2 : 1.2, i % 7 === 0 ? 2 : 1.2);
  }
  // the moon, pale and low
  glow(ctx, 1010, 96, 120, 'rgba(210, 220, 240, 0.25)');
  ctx.fillStyle = '#e6e8ee';
  ctx.beginPath(); ctx.arc(1010, 96, 34, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(200, 205, 220, 0.5)';
  ctx.beginPath(); ctx.arc(998, 88, 8, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(1022, 108, 5, 0, Math.PI * 2); ctx.fill();
  // thin cloud bands
  ctx.fillStyle = 'rgba(120, 130, 150, 0.12)';
  ctx.beginPath(); ctx.ellipse(420, 150, 260, 22, -0.05, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(980, 184, 300, 18, 0.04, 0, Math.PI * 2); ctx.fill();
}

function drawSea(ctx, t) {
  ctx.fillStyle = vgrad(ctx, 0, 300, 0, 440, [
    [0, '#101c2a'], [1, '#0a1018'],
  ]);
  ctx.fillRect(0, 300, 1280, 140);
  // the moon's road on the water
  for (let i = 0; i < 16; i++) {
    const y = 308 + i * 8;
    const w = 60 - i * 2.4 + Math.sin(t * 1.2 + i) * 10;
    ctx.fillStyle = `rgba(200, 210, 230, ${0.14 - i * 0.007})`;
    ctx.fillRect(1010 - w / 2, y, w, 2.4);
  }
  // a slow swell
  ctx.strokeStyle = 'rgba(120, 150, 170, 0.14)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) {
    const y = 330 + i * 18;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= 1280; x += 80) {
      ctx.lineTo(x, y + Math.sin(t * 0.7 + x * 0.01 + i) * 3);
    }
    ctx.stroke();
  }
  // a boat riding at anchor, a lantern on its mast
  ctx.fillStyle = '#0c1218';
  ctx.beginPath();
  ctx.moveTo(760, 372); ctx.lineTo(900, 372); ctx.lineTo(884, 386); ctx.lineTo(776, 386); ctx.closePath();
  ctx.fill();
  ctx.fillRect(828, 328, 3, 44);
  ctx.fillStyle = 'rgba(255, 190, 100, 0.85)';
  ctx.beginPath(); ctx.arc(829, 326, 3.5, 0, Math.PI * 2); ctx.fill();
  glow(ctx, 829, 326, 26, 'rgba(255, 190, 100, 0.25)');
}

function drawTower(ctx, t) {
  // the lighthouse rising behind the dock door, its beam turning out to sea
  ctx.save();
  ctx.fillStyle = '#161a20';
  ctx.beginPath();
  ctx.moveTo(60, 620);
  ctx.lineTo(96, 120);
  ctx.lineTo(244, 120);
  ctx.lineTo(280, 620);
  ctx.closePath();
  ctx.fill();
  // painted bands
  ctx.fillStyle = 'rgba(210, 200, 180, 0.10)';
  ctx.beginPath();
  ctx.moveTo(88, 300); ctx.lineTo(252, 300); ctx.lineTo(258, 360); ctx.lineTo(82, 360); ctx.closePath();
  ctx.fill();
  // the door in the tower wall
  ctx.fillStyle = '#0d0f13';
  roundRect(ctx, 88, 300, 164, 260, 6); ctx.fill();
  ctx.fillStyle = 'rgba(255, 190, 110, 0.10)';
  roundRect(ctx, 100, 312, 140, 236, 4); ctx.fill();
  // lantern room
  ctx.fillStyle = '#1d222a';
  roundRect(ctx, 130, 78, 80, 50, 4); ctx.fill();
  ctx.fillStyle = 'rgba(255, 210, 130, 0.85)';
  roundRect(ctx, 140, 86, 60, 34, 3); ctx.fill();
  glow(ctx, 170, 102, 90, 'rgba(255, 200, 110, 0.35)');
  ctx.fillStyle = '#12161c';
  ctx.beginPath(); ctx.moveTo(120, 80); ctx.lineTo(170, 48); ctx.lineTo(220, 80); ctx.closePath(); ctx.fill();
  // the beam: two soft wedges that turn with time
  const angle = Math.sin(t * 0.35) * 0.5;
  ctx.translate(170, 102);
  ctx.rotate(angle);
  ctx.fillStyle = vgrad(ctx, 0, 0, 560, 0, [[0, 'rgba(255, 220, 150, 0.20)'], [1, 'rgba(255, 220, 150, 0)']]);
  ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(560, -90); ctx.lineTo(560, 70); ctx.lineTo(0, 8); ctx.closePath(); ctx.fill();
  ctx.rotate(Math.PI);
  ctx.fillStyle = vgrad(ctx, 0, 0, 420, 0, [[0, 'rgba(255, 220, 150, 0.10)'], [1, 'rgba(255, 220, 150, 0)']]);
  ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(420, -70); ctx.lineTo(420, 60); ctx.lineTo(0, 8); ctx.closePath(); ctx.fill();
  ctx.restore();
}

function drawPlanks(ctx) {
  ctx.fillStyle = vgrad(ctx, 0, 430, 0, 720, [[0, '#2a2018'], [1, '#120d09']]);
  ctx.fillRect(0, 430, 1280, 290);
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.5)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 20; i++) {
    const y = 434 + i * 10;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1280, y); ctx.stroke();
  }
  for (let i = 0; i < 10; i++) {
    const x = i * 140 + (i % 2) * 30;
    ctx.beginPath(); ctx.moveTo(x, 430); ctx.lineTo(x - 20, 720); ctx.stroke();
  }
  speckle(ctx, 0, 430, 1280, 290, 300, 'rgba(255, 220, 180, 0.05)', 29, 1.4);
  // mooring post and rope
  ctx.fillStyle = '#33261a';
  roundRect(ctx, 900, 430, 26, 110, 6); ctx.fill();
  ctx.strokeStyle = 'rgba(160, 130, 90, 0.5)';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(913, 450, 18, 0, Math.PI * 2); ctx.stroke();
}

function drawBarrel(ctx) {
  // an oil barrel: staves, iron hoops, a fat belly, a bung on top
  ctx.save();
  ctx.fillStyle = vgrad(ctx, 396, 0, 576, 0, [[0, '#2e2318'], [0.35, '#4a3824'], [1, '#241a12']]);
  ctx.beginPath();
  ctx.moveTo(412, 352);
  ctx.quadraticCurveTo(384, 430, 412, 506);
  ctx.lineTo(560, 506);
  ctx.quadraticCurveTo(588, 430, 560, 352);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.4)';
  ctx.lineWidth = 2;
  for (let i = 1; i < 6; i++) {
    const x = 412 + i * 24.6;
    ctx.beginPath();
    ctx.moveTo(x, 356);
    ctx.quadraticCurveTo(x - 6, 430, x, 502);
    ctx.stroke();
  }
  // hoops
  ctx.strokeStyle = '#3a3a3c';
  ctx.lineWidth = 8;
  for (const y of [376, 430, 486]) {
    ctx.beginPath();
    ctx.ellipse(486, y, 76, 8, 0, 0, Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(410, y);
    ctx.lineTo(562, y);
    ctx.stroke();
  }
  // top lid and bung
  ctx.fillStyle = '#5a4630';
  ctx.beginPath(); ctx.ellipse(486, 352, 74, 14, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2a2016';
  ctx.beginPath(); ctx.ellipse(506, 350, 12, 4, 0, 0, Math.PI * 2); ctx.fill();
  // a small stencil mark
  ctx.strokeStyle = 'rgba(214, 176, 106, 0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(486, 430, 16, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(486, 414); ctx.lineTo(486, 446); ctx.stroke();
  ctx.restore();
}

function drawBucket(ctx) {
  // the fish bucket, one herring's tail over the rim until it is taken
  ctx.save();
  ctx.fillStyle = vgrad(ctx, 636, 0, 806, 0, [[0, '#2c3438'], [0.4, '#4a565c'], [1, '#232a2e']]);
  ctx.beginPath();
  ctx.moveTo(650, 420);
  ctx.lineTo(792, 420);
  ctx.lineTo(772, 506);
  ctx.lineTo(670, 506);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(180, 190, 194, 0.25)';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(721, 420, 71, 12, 0, 0, Math.PI * 2); ctx.stroke();
  // handle
  ctx.strokeStyle = '#5a6266';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(721, 416, 58, Math.PI, Math.PI * 2); ctx.stroke();
  // water glint
  ctx.fillStyle = 'rgba(120, 160, 170, 0.35)';
  ctx.beginPath(); ctx.ellipse(721, 444, 58, 8, 0, 0, Math.PI * 2); ctx.fill();
  if (!state.flags.tookFish) {
    ctx.fillStyle = '#9fb6c4';
    ctx.beginPath(); ctx.ellipse(736, 420, 16, 7, 0.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(748, 412); ctx.lineTo(760, 406); ctx.lineTo(756, 420); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

function drawKeeper(ctx, t) {
  const breathe = Math.sin(t * 1.2) * 2;
  silhouetteFigure(ctx, 330, 326 + breathe, 0.95, 'rgba(180, 190, 210, 0.4)', 'rgba(8, 10, 14, 0.95)');
}

function drawGlints(ctx, t) {
  glint(ctx, 500, 330, t);
  glint(ctx, 740, 470, t + 2);
  glint(ctx, 200, 470, t + 4);
  glint(ctx, 1000, 350, t + 1);
}
