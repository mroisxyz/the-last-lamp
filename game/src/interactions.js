// What every click means: the story's little puzzle, the words each thing
// answers with, and the satchel item used on what. Kept apart from drawing so
// the rules read in one place.
import { state, ROOMS, hasItem, addItem, removeItem } from './state.js';
import { say, sayLines } from './dialogue.js';

export function begin() {
  say('Morrow', "Fog's coming off the point. Light the lamp, keeper, or the boats run blind.");
}

export function clickHotspot(hotspot) {
  const item = state.selected;
  state.selected = null;
  if (item && useItem(item, hotspot.id)) return;
  if (hotspot.id === 'door') {
    if (state.room === ROOMS.LIGHTHOUSE) {
      state.room = ROOMS.DOCK;
      say('You', 'The dock air is cold and salt-stung.');
    } else {
      state.room = ROOMS.LIGHTHOUSE;
      say('You', 'Back in the warm stone of the lamp room.');
    }
    return;
  }
  if (state.room === ROOMS.LIGHTHOUSE) {
    if (hotspot.id === 'lamp') clickLamp();
    else if (hotspot.id === 'gull') clickGull();
    else if (hotspot.id === 'desk') clickDesk();
  } else {
    if (hotspot.id === 'barrel') clickBarrel();
    else if (hotspot.id === 'bucket') clickBucket();
    else if (hotspot.id === 'sea') say('You', "Far out, a boat's lantern answers the dark. Not for long, if the fog wins.");
  }
}

function clickLamp() {
  if (state.flags.lampLit) {
    say('You', 'The lamp burns steady. The point is a star again, and the boats will see it.');
    return;
  }
  if (!state.flags.lampOiled) {
    if (hasItem('oilcan')) {
      if (state.flags.oilFilled) useItem('oilcan', 'lamp');
      else say('You', 'The can is empty. The barrel on the dock would fill it.');
    } else {
      say('You', 'The wick is dry as bone. It needs oil, and a flame.');
    }
    return;
  }
  if (hasItem('matches')) useItem('matches', 'lamp');
  else say('You', 'The wick is soaked and ready. One spark now, and no matches.');
}

function clickGull() {
  const f = state.flags;
  if (f.gullFed) {
    say('Morrow', 'I remember you, keeper. Warm hands, cold fish. The fog does not scare me.');
    return;
  }
  if (hasItem('fish')) {
    removeItem('fish');
    f.gullFed = true;
    addItem('key');
    sayLines([
      ['Morrow', 'Oh. For me?'],
      ['You', 'You gulp it whole. Then you drop something bright at my feet: a brass key.'],
      ['Morrow', 'I remember that. I keep what I am given, and I give back what I keep.'],
    ]);
    return;
  }
  f.talkedToGull = true;
  say('Morrow', 'A herring would loosen my tongue. The bucket on the dock is full of them.');
}

function clickDesk() {
  const f = state.flags;
  if (!f.drawerOpen) {
    if (hasItem('key')) {
      f.drawerOpen = true;
      addItem('matches');
      sayLines([
        ['You', 'The brass key turns with a click. In the drawer: a box of matches and an old tide chart.'],
      ]);
    } else {
      say('You', 'The drawer is locked. A brass keyhole, worn shiny from use.');
    }
    return;
  }
  say('You', 'The drawer hangs open. Nothing left but the tide chart and a smell of cedar.');
}

function clickBarrel() {
  if (hasItem('oilcan')) {
    if (state.flags.oilFilled) say('You', 'The can is full to the lip already.');
    else {
      state.flags.oilFilled = true;
      say('You', 'You hold the can under the tap. The barrel glugs, and the can runs heavy and full.');
    }
    return;
  }
  say('You', 'Lamp oil, and plenty of it. If only you had a can to carry it in.');
}

function clickBucket() {
  if (!state.flags.tookFish) {
    state.flags.tookFish = true;
    addItem('fish');
    say('You', 'A herring, cold and silver. Morrow on the sill would trade you something for it.');
    return;
  }
  say('You', 'Only brine and scales now.');
}

// Using an armed satchel item on a hotspot. Returns true when the click was
// handled as a use, false to fall back to the hotspot's own action.
function useItem(item, target) {
  const f = state.flags;
  if (target === 'lamp') {
    if (item === 'oilcan') {
      if (!f.oilFilled) {
        say('You', 'The can is empty. The barrel on the dock would fill it.');
        return true;
      }
      f.lampOiled = true;
      f.oilFilled = false;
      say('You', 'You pour the oil into the reservoir. The wick drinks it dark and glossy.');
      return true;
    }
    if (item === 'matches') {
      if (!f.lampOiled) {
        say('You', 'The wick must drink before it can burn. Oil first.');
        return true;
      }
      lightLamp();
      return true;
    }
  }
  if (target === 'gull' && item === 'fish') {
    removeItem('fish');
    f.gullFed = true;
    addItem('key');
    sayLines([
      ['Morrow', 'Oh. For me?'],
      ['You', 'You gulp it whole. Then you drop something bright at my feet: a brass key.'],
      ['Morrow', 'I remember that. I keep what I am given, and I give back what I keep.'],
    ]);
    return true;
  }
  if (target === 'desk' && item === 'key') {
    if (!f.drawerOpen) {
      f.drawerOpen = true;
      addItem('matches');
      say('You', 'The brass key turns with a click. In the drawer: a box of matches and an old tide chart.');
    } else {
      say('You', 'The drawer is already open.');
    }
    return true;
  }
  return false;
}

function lightLamp() {
  state.flags.lampLit = true;
  state.ending = true;
  removeItem('matches');
  sayLines([
    ['You', 'The match hisses. The wick catches, gutters, and holds.'],
    ['Morrow', 'There. A star on the point again. The boats will find their way home.'],
    ['You', 'The beam swings out over the water, slow and sure, and the fog leans back from it.'],
  ]);
}
