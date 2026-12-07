// The one mutable record of the run: which room you stand in, what the satchel
// holds, which story flags the puzzle set, and the dialogue that is playing.
export const ROOMS = { LIGHTHOUSE: 'lighthouse', DOCK: 'dock' };

export const state = {
  room: ROOMS.LIGHTHOUSE,
  inventory: [],          // item ids, in the order they were picked up
  selected: null,         // item id armed in the satchel, or null
  flags: {
    drawerOpen: false,    // the desk drawer has been unlocked
    oilFilled: false,     // the oil can holds lamp oil
    gullFed: false,       // Morrow the gull has been given the fish
    tookFish: false,      // the fish is out of the bucket
    lampOiled: false,     // the wick has soaked
    lampLit: false,       // the lighthouse is burning again
    talkedToGull: false,
  },
  dialogue: [],           // queue of { speaker, text }
  hover: null,            // hotspot id under the pointer
  time: 0,                // seconds since the page opened
  ending: false,
};

export function hasItem(id) {
  return state.inventory.includes(id);
}

export function addItem(id) {
  if (!hasItem(id)) state.inventory.push(id);
}

export function removeItem(id) {
  const at = state.inventory.indexOf(id);
  if (at !== -1) state.inventory.splice(at, 1);
  if (state.selected === id) state.selected = null;
}
