// Pointer and keyboard: maps the window's mouse position into the canvas's
// design space, decides what a click lands on, and keeps the cursor honest
// about what answers back.
import { state } from './state.js';
import { findHotspot } from './hotspots.js';
import { hitItem, toggleSelect } from './inventory.js';
import { advance, isOpen } from './dialogue.js';
import { clickHotspot } from './interactions.js';
import { W, H } from './paint.js';

export const pointer = { x: W / 2, y: H / 2, down: false };

export function attach(canvas) {
  canvas.addEventListener('pointermove', (event) => {
    const p = toDesign(canvas, event);
    pointer.x = p.x;
    pointer.y = p.y;
    updateHover();
  });
  canvas.addEventListener('pointerdown', (event) => {
    const p = toDesign(canvas, event);
    pointer.x = p.x;
    pointer.y = p.y;
    pointer.down = true;
    handleClick();
    pointer.down = false;
  });
  canvas.addEventListener('pointerleave', () => {
    state.hover = null;
  });
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      if (isOpen()) {
        advance();
        event.preventDefault();
      }
    } else if (event.key === 'Escape') {
      state.selected = null;
    }
  });
}

function toDesign(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

function updateHover() {
  state.hover = findHotspot(pointer.x, pointer.y)?.id || null;
}

function handleClick() {
  if (isOpen()) {
    advance();
    return;
  }
  const item = hitItem(pointer.x, pointer.y);
  if (item) {
    toggleSelect(item);
    return;
  }
  const hotspot = findHotspot(pointer.x, pointer.y);
  if (hotspot) {
    clickHotspot(hotspot);
  } else {
    state.selected = null;
  }
  updateHover();
}

// The verb tag by the pointer: what a click would do to the thing under it.
export function cursorVerb() {
  if (isOpen()) return 'Continue';
  const item = hitItem(pointer.x, pointer.y);
  if (item) return state.selected === item ? 'Put away' : 'Take in hand';
  const list = state.hover;
  if (!list) return null;
  const hotspot = findHotspot(pointer.x, pointer.y);
  if (!hotspot) return null;
  if (state.selected) return 'Use ' + state.selected + ' on ' + hotspot.label;
  return hotspot.verb + ' ' + hotspot.label;
}
