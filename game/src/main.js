// Boot and the frame loop: size the canvas, wire input, then each frame paint
// the current room, the satchel, the spoken line and the pointer's own hint.
import { state, ROOMS } from './state.js';
import { attach, pointer, cursorVerb } from './input.js';
import { update as updateDialogue, draw as drawDialogue, isOpen } from './dialogue.js';
import { draw as drawInventory } from './inventory.js';
import { findHotspot } from './hotspots.js';
import { draw as drawLighthouse } from './scene-lighthouse.js';
import { draw as drawDock } from './scene-dock.js';
import { begin } from './interactions.js';
import { shotName, applyShot } from './shots.js';
import { roundRect, W, H } from './paint.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
let last = performance.now();
let frozenTime = null;

function boot() {
  attach(canvas);
  const shot = shotName();
  if (shot) {
    applyShot(shot);
    frozenTime = 2.6;
  } else {
    begin();
  }
  requestAnimationFrame(frame);
}

function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  state.time = frozenTime !== null ? frozenTime : state.time + dt;
  updateDialogue(dt);
  updateHover();
  draw();
  requestAnimationFrame(frame);
}

function updateHover() {
  state.hover = findHotspot(pointer.x, pointer.y)?.id || null;
  canvas.style.cursor = state.hover || isOpen() ? 'pointer' : 'default';
}

function draw() {
  ctx.save();
  ctx.clearRect(0, 0, W, H);
  if (state.room === ROOMS.DOCK) drawDock(ctx, state.time);
  else drawLighthouse(ctx, state.time);
  drawVignette();
  drawTitle();
  drawDialogue(ctx);
  drawInventory(ctx);
  drawPointer();
  ctx.restore();
}

function drawVignette() {
  const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 0.95);
  g.addColorStop(0, 'rgba(0, 0, 0, 0)');
  g.addColorStop(1, 'rgba(0, 0, 0, 0.55)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

function drawTitle() {
  ctx.save();
  ctx.font = '600 18px Georgia, serif';
  ctx.fillStyle = 'rgba(226, 200, 150, 0.55)';
  ctx.letterSpacing = '3px';
  ctx.fillText('THE LAST LAMP', 40, 48);
  ctx.letterSpacing = '0px';
  ctx.font = 'italic 14px Georgia, serif';
  ctx.fillStyle = 'rgba(226, 200, 150, 0.35)';
  ctx.fillText(state.room === ROOMS.DOCK ? 'Gull Point, the dock' : 'Gull Point, the lamp room', 40, 70);
  ctx.restore();
}

function drawPointer() {
  const verb = cursorVerb();
  if (verb) {
    ctx.save();
    ctx.font = '600 16px Georgia, serif';
    const w = ctx.measureText(verb).width + 28;
    let x = pointer.x + 22;
    let y = pointer.y + 18;
    if (x + w > W - 12) x = pointer.x - w - 12;
    if (y > H - 40) y = pointer.y - 34;
    roundRect(ctx, x, y, w, 28, 6);
    ctx.fillStyle = 'rgba(10, 12, 16, 0.9)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(214, 176, 106, 0.7)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#f0dcae';
    ctx.fillText(verb, x + 14, y + 19);
    ctx.restore();
  }
  // the pointer itself: a small warm arrow, always at the same spot
  ctx.save();
  ctx.translate(pointer.x, pointer.y);
  ctx.fillStyle = 'rgba(250, 236, 200, 0.95)';
  ctx.strokeStyle = 'rgba(20, 16, 10, 0.9)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, 22);
  ctx.lineTo(6, 16);
  ctx.lineTo(10, 25);
  ctx.lineTo(15, 22);
  ctx.lineTo(11, 14);
  ctx.lineTo(19, 13);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

boot();
