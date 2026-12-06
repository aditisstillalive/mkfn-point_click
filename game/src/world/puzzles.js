// The puzzle chain: ten steps, each one prompted by something a character says or a page Wren reads.
// `hint` is the story clue that points at the step; `needs` lists the steps that must come first.

export const PUZZLE_CHAIN = [
  { id: 'brief', title: 'Hear Tamsin out', room: 'harbour', needs: [], hint: 'The ferrywoman knows why the lamp is dark.' },
  { id: 'hook', title: "Borrow Pell's boathook", room: 'chandlery', needs: ['brief'], hint: 'Pell lost his spectacles in the tide pools.' },
  { id: 'specs', title: 'Fish the glint from the pool', room: 'tidepools', needs: ['hook'], hint: 'Something shines in the deep pool, out of reach.' },
  { id: 'oil', title: 'Return the spectacles', room: 'chandlery', needs: ['specs'], hint: 'Pell keeps the keeper’s oil ration.' },
  { id: 'herring', title: 'Get a herring', room: 'harbour', needs: ['brief'], hint: '"The Admiral trades. Fish for shine."' },
  { id: 'key', title: 'Trade with the Admiral', room: 'cliff', needs: ['herring'], hint: 'The gull hoards the keeper’s key in his nest.' },
  { id: 'door', title: 'Unlock the lighthouse', room: 'cliff', needs: ['key'], hint: 'The tower door has been locked since the fever.' },
  { id: 'glass', title: 'Find the lost green pane', room: 'tidepools', needs: ['brief'], hint: 'Hobb’s log: the green pane blew out in the gale.' },
  { id: 'matches', title: 'Dry the matches', room: 'chandlery', needs: ['door'], hint: 'The tower matches are damp. Pell’s stove is hot.' },
  { id: 'lamp', title: 'Relight the lamp', room: 'lamproom', needs: ['oil', 'glass', 'matches'], hint: 'Oil, a coloured pane, and a flame.' },
];

export function stepById(id) {
  return PUZZLE_CHAIN.find((s) => s.id === id);
}
