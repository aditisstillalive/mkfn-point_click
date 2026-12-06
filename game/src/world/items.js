// Inventory items: what each is called, what Wren says on looking at it, and which items combine.

export const ITEMS = {
  boathook: { name: 'Boathook', look: "Pell's boathook. Long enough to reach things that don't want reaching." },
  spectacles: { name: "Pell's spectacles", short: 'Spectacles', look: 'Thick as bottle-ends. Without them Pell thinks I am a coat-stand.' },
  oil: { name: 'Lamp oil', look: "A flask of keeper's lamp oil. It smells like a winter evening." },
  greenpane: { name: 'Green storm-glass', short: 'Green glass', look: 'A pane of green glass, edges rounded by the sea. Exactly the size of a lamp frame.' },
  redpane: { name: 'Red pane', look: 'The red warning pane. Red means keep away from these rocks.' },
  herring: { name: 'Herring', look: 'One herring, staring at me with deep disappointment.' },
  key: { name: "Keeper's key", short: 'Brass key', look: 'Brass, heavy, and slightly pecked.' },
  dampmatches: { name: 'Damp matches', look: 'Soggy. They would sooner make soup than fire.' },
  matches: { name: 'Dry matches', look: 'Warm from the stove and crackling to be struck.' },
  chart: { name: 'Tide chart', look: 'My own map of the cove. I drew the pools as little eyes.' },
};

/** Item-on-item combinations: key is the two ids sorted and joined with '+'. */
export const COMBOS = {
  'boathook+herring': { say: "A herring on a stick is still a herring. The Admiral won't be fooled by presentation." },
  'dampmatches+oil': { say: 'Oil on damp matches makes oily damp matches. I need heat, not more wet.' },
  'greenpane+redpane': { say: 'Green and red together make a very confusing traffic light.' },
  'key+spectacles': { say: "Pell needs his spectacles more than the door needs to see." },
};

export function comboKey(a, b) {
  return [a, b].sort().join('+');
}
