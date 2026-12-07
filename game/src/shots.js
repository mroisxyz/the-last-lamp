// Deterministic screenshot states: ?shot=cover|dock|gull|lit sets the room,
// the satchel, the story flags, one spoken line and where the pointer rests,
// so a screenshot shows a chosen moment of the game exactly.
import { state, ROOMS } from './state.js';
import { pointer } from './input.js';
import { revealNow } from './dialogue.js';

export const SHOTS = {
  cover: {
    room: ROOMS.LIGHTHOUSE,
    inventory: ['oilcan', 'key'],
    flags: { oilFilled: true, drawerOpen: true, gullFed: true, talkedToGull: true },
    line: ['Morrow', 'A star on the point again. The boats will find their way home.'],
    pointer: [520, 290],
  },
  dock: {
    room: ROOMS.DOCK,
    inventory: ['oilcan', 'fish'],
    flags: { tookFish: true, oilFilled: false },
    line: ['You', 'Lamp oil, and plenty of it. If only the can were not empty.'],
    pointer: [470, 500],
  },
  gull: {
    room: ROOMS.LIGHTHOUSE,
    inventory: ['fish'],
    flags: { tookFish: true },
    line: ['Morrow', 'A herring would loosen my tongue. The bucket on the dock is full of them.'],
    pointer: [1096, 286],
  },
  lit: {
    room: ROOMS.LIGHTHOUSE,
    inventory: ['key'],
    flags: { lampLit: true, lampOiled: true, drawerOpen: true, gullFed: true },
    line: ['You', 'The beam swings out over the water, slow and sure, and the fog leans back from it.'],
    pointer: [534, 262],
    ending: true,
  },
};

export function shotName() {
  if (typeof location === 'undefined') return null;
  const name = new URLSearchParams(location.search).get('shot');
  return name && SHOTS[name] ? name : null;
}

export function applyShot(name) {
  const shot = SHOTS[name];
  state.room = shot.room;
  state.inventory = [...shot.inventory];
  state.selected = null;
  Object.assign(state.flags, shot.flags);
  state.ending = Boolean(shot.ending);
  state.dialogue = [{ speaker: shot.line[0], text: shot.line[1] }];
  revealNow();
  pointer.x = shot.pointer[0];
  pointer.y = shot.pointer[1];
  state.hover = null;
}
