// The satchel strip along the bottom: the item catalogue, its little painted
// icons, the slots you click to arm an item, and the strip's hit test.
import { state } from './state.js';
import { roundRect } from './paint.js';

export const ITEMS = {
  fish: { name: 'Herring', color: '#9fb6c4' },
  key: { name: 'Brass key', color: '#d6b06a' },
  oilcan: { name: 'Oil can', color: '#b8a27a' },
  matches: { name: 'Matches', color: '#c86a4a' },
};

const SLOT = 64;
const GAP = 12;
const X0 = 336;
const Y0 = 644;

export function itemName(id) {
  return (ITEMS[id] || {}).name || id;
}

function slotRect(i) {
  return { x: X0 + i * (SLOT + GAP), y: Y0, w: SLOT, h: SLOT };
}

export function hitItem(x, y) {
  for (let i = 0; i < state.inventory.length; i++) {
    const s = slotRect(i);
    if (x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h) return state.inventory[i];
  }
  return null;
}

export function toggleSelect(id) {
  state.selected = state.selected === id ? null : id;
}

export function draw(ctx) {
  ctx.save();
  // the leather strip
  roundRect(ctx, 168, 632, 944, 80, 10);
  ctx.fillStyle = 'rgba(32, 24, 18, 0.92)';
  ctx.fill();
  roundRect(ctx, 168, 632, 944, 80, 10);
  ctx.strokeStyle = 'rgba(214, 176, 106, 0.5)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.font = '600 15px Georgia, serif';
  ctx.fillStyle = 'rgba(214, 176, 106, 0.85)';
  ctx.fillText('SATCHEL', 196, 676);

  state.inventory.forEach((id, i) => {
    const s = slotRect(i);
    roundRect(ctx, s.x, s.y, s.w, s.h, 8);
    ctx.fillStyle = 'rgba(12, 10, 8, 0.75)';
    ctx.fill();
    ctx.strokeStyle = state.selected === id ? 'rgba(255, 214, 130, 0.95)' : 'rgba(160, 130, 90, 0.45)';
    ctx.lineWidth = state.selected === id ? 3 : 1.5;
    ctx.stroke();
    drawItemIcon(ctx, id, s.x + s.w / 2, s.y + s.h / 2);
  });

  if (state.selected) {
    ctx.font = 'italic 15px Georgia, serif';
    ctx.fillStyle = 'rgba(255, 224, 160, 0.9)';
    ctx.fillText(itemName(state.selected) + ' in hand', 196, 700);
  }
  ctx.restore();
}

// Each icon is a few shapes, drawn to read at 64 pixels: the herring's curve,
// the key's bow and bit, the oil can's spout, the matchbox's strike.
export function drawItemIcon(ctx, id, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);
  if (id === 'fish') {
    ctx.fillStyle = '#9fb6c4';
    ctx.beginPath();
    ctx.ellipse(0, 0, 20, 10, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-18, 0); ctx.lineTo(-30, -9); ctx.lineTo(-30, 9); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#2b3a44';
    ctx.beginPath(); ctx.arc(10, -2, 2.4, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(43, 58, 68, 0.5)';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(2, 0, 8, -0.6, 0.6); ctx.stroke();
  } else if (id === 'key') {
    ctx.strokeStyle = '#d6b06a';
    ctx.fillStyle = '#d6b06a';
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(-12, 0, 9, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-3, 0); ctx.lineTo(18, 0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(12, 0); ctx.lineTo(12, 8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(18, 0); ctx.lineTo(18, 6); ctx.stroke();
  } else if (id === 'oilcan') {
    ctx.fillStyle = '#b8a27a';
    roundRect(ctx, -16, -10, 26, 24, 4); ctx.fill();
    ctx.strokeStyle = '#b8a27a';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(4, -6); ctx.lineTo(22, -16); ctx.stroke();
    ctx.beginPath(); ctx.arc(-15, 14, 6, 0, Math.PI); ctx.stroke();
    ctx.fillStyle = '#6b5a3c';
    roundRect(ctx, -10, -16, 14, 6, 2); ctx.fill();
  } else if (id === 'matches') {
    ctx.fillStyle = '#8a5a3a';
    roundRect(ctx, -16, -8, 32, 20, 3); ctx.fill();
    ctx.fillStyle = '#d8c8a8';
    roundRect(ctx, -12, -4, 24, 8, 2); ctx.fill();
    ctx.strokeStyle = '#c86a4a';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(6, -10); ctx.lineTo(10, -20); ctx.stroke();
    ctx.fillStyle = '#e8b04a';
    ctx.beginPath(); ctx.arc(10, -21, 4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
