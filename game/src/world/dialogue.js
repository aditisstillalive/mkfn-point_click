// Conversations with Gullhaven's three locals. Each greeting changes with what the character remembers,
// and each menu offers only what Wren has a reason to say right now.

import { hasItem, remembers, isSolved } from '../core/state.js';

/** Run a menu until an option returns 'bye'. Options: { text, if?: (s)=>bool, run: async (api)=>void|'bye' }. */
async function menu(api, options) {
  for (;;) {
    const open = options.filter((o) => !o.if || o.if(api.s));
    const pick = await api.choose(open.map((o) => o.text));
    const result = await open[pick].run(api);
    if (result === 'bye') return;
  }
}

async function tamsinGreeting(api) {
  const s = api.s;
  if (!s.flags.metTamsin) {
    s.flags.metTamsin = true;
    await api.say('tamsin', "Wren! The lamp's gone dark, and your mother's on the fog-ferry tonight.");
    await api.say('wren', "Where's Keeper Hobb?");
    await api.say('tamsin', 'Abed with the fever. And the Admiral flew off with his key. That gull hoards anything that shines.');
    api.solve('brief');
    return;
  }
  if (remembers(s, 'tamsin', 'Took a herring without asking') && !remembers(s, 'tamsin', 'Owned up to the herring')) {
    await api.say('tamsin', 'Mm. Wren. My basket feels a fish lighter this evening.');
  } else if (remembers(s, 'tamsin', 'Said Orrin’s name aloud')) {
    await api.say('tamsin', 'There’s my lamplighter. Orrin would’ve liked you.');
  } else if (isSolved(s, 'oil')) {
    await api.say('tamsin', 'Pell’s telling the whole quay you found his spectacles. Can’t shut him up.');
  } else {
    await api.say('tamsin', 'Still dark up there, love. Ferry horn in an hour, maybe less.');
  }
}

export const CONVERSATIONS = {
  async tamsin(api) {
    await tamsinGreeting(api);
    await menu(api, [
      {
        text: 'How do I get a key back from a gull?',
        run: async (a) => {
          await a.say('tamsin', 'The Admiral trades. Fish for shine, shine for fish. Always has.');
          await a.say('tamsin', 'He nests up the cliff path, by Orrin’s stone.');
        },
      },
      {
        text: 'Could I have a herring, please?',
        if: (s) => !hasItem(s, 'herring') && !s.flags.basketEmpty && !isSolved(s, 'key'),
        run: async (a) => {
          await a.say('tamsin', 'Since you asked nicely. Take the fat one.');
          a.s.flags.basketEmpty = true;
          a.give('herring');
          a.solve('herring');
          a.remember('tamsin', 'Asked before taking a herring', 1);
        },
      },
      {
        text: 'About that herring I took...',
        if: (s) => remembers(s, 'tamsin', 'Took a herring without asking') && !remembers(s, 'tamsin', 'Owned up to the herring'),
        run: async (a) => {
          await a.say('wren', 'I took a herring from your basket. I should have asked.');
          await a.say('tamsin', 'I saw. I always see. ...But you said so, and that counts.');
          a.remember('tamsin', 'Owned up to the herring', 1);
        },
      },
      {
        text: 'I read Orrin’s name on the stone.',
        if: (s) => s.flags.readStone && !remembers(s, 'tamsin', 'Said Orrin’s name aloud'),
        run: async (a) => {
          await a.say('tamsin', '...Nobody’s said his name to me in a year.');
          await a.say('tamsin', 'Thank you, Wren. He built that green pane, you know. Ground it himself.');
          a.remember('tamsin', 'Said Orrin’s name aloud', 1);
        },
      },
      {
        text: 'What colour does the ferry steer by?',
        run: async (a) => {
          await a.say('tamsin', 'Green for home. Red for keep-away-from-these-rocks.');
          await a.say('tamsin', 'Hobb’s green pane blew out in last week’s gale. Washed somewhere, I expect.');
          a.s.flags.knowsGreen = true;
        },
      },
      { text: 'I’d better get on.', run: async (a) => { await a.say('tamsin', 'Go on. Ferry won’t wait.'); return 'bye'; } },
    ]);
  },

  async pell(api) {
    const s = api.s;
    if (!s.flags.metPell) {
      s.flags.metPell = true;
      await api.say('pell', 'Who’s that? A shape. A Wren-shaped shape?');
      await api.say('pell', 'I dropped my spectacles in the tide pools and the world has gone to porridge.');
    } else if (isSolved(s, 'oil')) {
      await api.say('pell', 'Ah, my favourite shape, now in focus!');
    } else if (remembers(s, 'pell', 'Demanded the boathook')) {
      await api.say('pell', 'Back again, Miss Urgent?');
    } else {
      await api.say('pell', 'Still porridge out there, Wren. Mind the barrels.');
    }
    await menu(api, [
      {
        text: 'Could I borrow your boathook, Mr Pell?',
        if: (st) => !st.flags.hasHook,
        run: async (a) => {
          await a.say('pell', 'Politely asked, politely lent. Off the wall, it’s yours till morning.');
          a.remember('pell', 'Asked nicely for the boathook', 1);
          a.s.flags.hookAllowed = true;
          a.s.flags.hasHook = true;
          a.give('boathook');
          a.solve('hook');
        },
      },
      {
        text: 'Give me the boathook. It’s urgent.',
        if: (st) => !st.flags.hasHook,
        run: async (a) => {
          await a.say('pell', 'Manners cost nothing, child. Here. Take it and go.');
          a.remember('pell', 'Demanded the boathook', 0);
          a.s.flags.hasHook = true;
          a.give('boathook');
          a.solve('hook');
        },
      },
      {
        text: 'I found your spectacles!',
        if: (st) => hasItem(st, 'spectacles'),
        run: async (a) => {
          a.take('spectacles');
          await a.say('pell', 'The world returns! Shelves! Jars! A Wren!');
          await a.say('pell', 'Here: Hobb’s ration of lamp oil. He’d want it burning tonight.');
          a.give('oil');
          a.solve('oil');
          a.remember('pell', 'Brought back his spectacles', 1);
        },
      },
      {
        text: 'What rattles in the MYSTERY jar?',
        if: (st) => !remembers(st, 'pell', 'Asked what rattles in the MYSTERY jar'),
        run: async (a) => {
          await a.say('pell', 'Buttons, mostly. One tooth. Not mine. I don’t ask and neither should you.');
          a.remember('pell', 'Asked what rattles in the MYSTERY jar', 0);
        },
      },
      {
        text: 'Do you know the Admiral?',
        run: async (a) => {
          await a.say('pell', 'That gull owes me for nine teaspoons and a thimble. He only ever trades for fish.');
          if (remembers(a.s, 'admiral', 'Poked his nest with a boathook')) await a.say('pell', 'And I hear you poked him with my boathook. He’ll sulk for a week.');
        },
      },
      {
        text: 'Why is the lamp dark?',
        run: async (a) => {
          await a.say('pell', 'Hobb’s fever, the gale, the gull. Bad luck comes in threes on this island.');
          await a.say('pell', 'His matches will be damp as a sock, too. Tower sweats in a gale.');
        },
      },
      { text: 'Bye, Mr Pell.', run: async (a) => { await a.say('pell', 'Mind the step. Or the shape of the step.'); return 'bye'; } },
    ]);
  },

  async admiral(api) {
    const s = api.s;
    if (isSolved(s, 'key')) {
      await api.say('admiral', 'KRAAK. (He looks smug and full of herring.)');
      return;
    }
    if (remembers(s, 'admiral', 'Poked his nest with a boathook')) {
      await api.say('wren', 'Evening, Admiral. No hard feelings?');
      await api.say('admiral', 'KRAAK! (Very hard feelings.)');
      return;
    }
    await api.say('wren', 'Evening, Admiral. I need the keeper’s key.');
    await api.say('admiral', 'Kraak. (He shuffles to sit on something shiny.)');
  },
};
