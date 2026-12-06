// The three endings, chosen by which pane burns in the lamp and how kindly Wren treated the harbour.

export const ENDINGS = [
  {
    id: 'homecoming',
    title: 'Homecoming',
    beam: '#7dffb0',
    test: (s) => s.flags.pane === 'green' && s.kindness >= 2,
    text: [
      'The green beam swings out over the fog, and the ferry horn answers it.',
      'Tamsin rows out to meet the ferry with a lantern held high. Pell brings a pot of tea for everyone.',
      'Your mother steps onto the quay and the whole harbour is there to see it.',
    ],
  },
  {
    id: 'quietquay',
    title: 'A Quiet Quay',
    beam: '#7dffb0',
    test: (s) => s.flags.pane === 'green',
    text: [
      'The green beam finds the ferry, and the ferry finds home.',
      'Your mother hugs you on an empty quay. Tamsin’s window stays dark tonight.',
      'She remembers the basket, and the manners. Gullhaven always remembers.',
    ],
  },
  {
    id: 'longway',
    title: 'The Long Way Round',
    beam: '#ff6a5a',
    test: () => true,
    text: [
      'A red beam sweeps the fog: keep away. The ferry’s lights turn, slow and obedient, for Saltreach.',
      'Three days later a letter arrives: “Saw your light, love. Very bright. Wrong colour.”',
      'Next time, listen to Tamsin.',
    ],
  },
];

export function chooseEnding(state) {
  return ENDINGS.find((e) => e.test(state));
}
