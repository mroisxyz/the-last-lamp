// Where each clickable thing is: the hotspot table for both rooms, its label,
// the verb the pointer shows over it, and the hit test the input asks.
import { state, ROOMS } from './state.js';

// Geometry is in the canvas's own 1280 by 720 design space; each shape is a
// rectangle {x, y, w, h} with an optional radius for round things.
export const HOTSPOTS = {
  [ROOMS.LIGHTHOUSE]: [
    { id: 'door', label: 'The door', verb: 'Open', shape: { x: 30, y: 168, w: 196, h: 336 } },
    { id: 'lamp', label: 'The lamp', verb: 'Use', shape: { x: 408, y: 150, w: 250, h: 300 } },
    { id: 'gull', label: 'Morrow', verb: 'Talk', shape: { x: 1032, y: 206, w: 150, h: 126 } },
    { id: 'desk', label: 'The desk', verb: 'Look', shape: { x: 906, y: 348, w: 330, h: 176 } },
  ],
  [ROOMS.DOCK]: [
    { id: 'door', label: 'The lighthouse door', verb: 'Open', shape: { x: 70, y: 288, w: 190, h: 220 } },
    { id: 'barrel', label: 'The oil barrel', verb: 'Use', shape: { x: 396, y: 340, w: 180, h: 176 } },
    { id: 'bucket', label: 'The fish bucket', verb: 'Take', shape: { x: 630, y: 400, w: 176, h: 116 } },
    { id: 'sea', label: 'The harbour', verb: 'Look', shape: { x: 860, y: 300, w: 350, h: 150 } },
  ],
};

export function findHotspot(x, y) {
  const list = HOTSPOTS[state.room] || [];
  for (let i = list.length - 1; i >= 0; i--) {
    const s = list[i].shape;
    if (x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h) return list[i];
  }
  return null;
}
