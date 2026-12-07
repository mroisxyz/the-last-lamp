// The line at the bottom of the screen: a queue of spoken lines, typed out one
// letter at a time, advanced by a click or Enter, and painted in an ink panel.
import { state } from './state.js';
import { roundRect } from './paint.js';

const CHARS_PER_SECOND = 58;
let typed = 0;          // letters of the current line revealed
let lineAge = 0;        // seconds the current line has been on screen

export function say(speaker, text) {
  state.dialogue.push({ speaker, text });
  if (state.dialogue.length === 1) resetLine();
}

export function sayLines(lines) {
  for (const [speaker, text] of lines) say(speaker, text);
}

function resetLine() {
  typed = 0;
  lineAge = 0;
}

export function current() {
  return state.dialogue[0] || null;
}

export function isOpen() {
  return state.dialogue.length > 0;
}

export function update(dt) {
  const line = current();
  if (!line) return;
  lineAge += dt;
  typed = Math.min(line.text.length, typed + dt * CHARS_PER_SECOND);
}

// Show the current line whole at once: used by the screenshot states, which
// must render a complete frame without waiting for the typewriter.
export function revealNow() {
  const line = current();
  if (line) typed = line.text.length;
}

export function advance() {
  const line = current();
  if (!line) return false;
  if (typed < line.text.length) {
    typed = line.text.length;
    return true;
  }
  state.dialogue.shift();
  resetLine();
  return true;
}

export function draw(ctx) {
  const line = current();
  if (!line) return;
  const x = 200, y = 516, w = 880, h = 108;
  ctx.save();
  // ink panel with a warm rule, slightly translucent so the scene glows through
  ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
  ctx.shadowBlur = 18;
  roundRect(ctx, x, y, w, h, 10);
  ctx.fillStyle = 'rgba(14, 18, 26, 0.88)';
  ctx.fill();
  ctx.shadowBlur = 0;
  roundRect(ctx, x, y, w, h, 10);
  ctx.strokeStyle = 'rgba(214, 176, 106, 0.55)';
  ctx.lineWidth = 2;
  ctx.stroke();
  // speaker tab
  ctx.font = '600 18px Georgia, serif';
  const name = line.speaker.toUpperCase();
  const nameW = ctx.measureText(name).width;
  roundRect(ctx, x + 26, y - 16, nameW + 28, 30, 6);
  ctx.fillStyle = 'rgba(214, 176, 106, 0.92)';
  ctx.fill();
  ctx.fillStyle = '#1a1408';
  ctx.fillText(name, x + 40, y + 5);
  // the line itself, wrapped to the panel
  ctx.font = '21px Georgia, serif';
  ctx.fillStyle = '#f3e9d2';
  const shown = line.text.slice(0, Math.floor(typed));
  wrapText(ctx, shown, x + 30, y + 44, w - 60, 30);
  // a small caret when the line is whole
  if (typed >= line.text.length && Math.floor(lineAge * 2) % 2 === 0) {
    ctx.fillStyle = 'rgba(214, 176, 106, 0.9)';
    ctx.beginPath();
    ctx.moveTo(x + w - 34, y + h - 30);
    ctx.lineTo(x + w - 20, y + h - 30);
    ctx.lineTo(x + w - 27, y + h - 20);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let row = 0;
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, y + row * lineHeight);
      line = word;
      row++;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, y + row * lineHeight);
}
