// What happens when Wren looks at, takes, uses or gives something to each hotspot.
// Keyed `room.spot`; `look` runs on right-click, `act` on left-click, `use(api, item)` with a held item.
// Every answer is written for its object, so wrong guesses still tell a bit of the story.

import { CONVERSATIONS } from './dialogue.js';
import { hasItem, isSolved, remembers } from '../core/state.js';

const say = (line) => async (api) => api.say('wren', line);

export const SCRIPTS = {
  // ---------- Harbour ----------
  'harbour.tamsin': {
    look: say('Tamsin. Ferrywoman, forty winters on this quay. Smells of tar and peppermint.'),
    act: (api) => CONVERSATIONS.tamsin(api),
    use: async (api, item) => {
      if (item === 'herring') return api.say('tamsin', 'Keep it, love. Somebody up the cliff wants it more than I do.');
      if (item === 'spectacles') return api.say('tamsin', 'Those are Pell’s. He’s been walking into his own door all week.');
      if (item === 'greenpane') {
        await api.say('tamsin', 'Orrin’s glass! You found it. Get it up that tower, quick.');
        api.s.flags.knowsGreen = true;
        return;
      }
      if (item === 'redpane') return api.say('tamsin', 'Red? Red tells a ferry to turn around, Wren.');
      return api.say('tamsin', 'What would I want with that?');
    },
  },
  'harbour.boat': {
    look: async (api) => {
      await api.say('wren', 'The Dabchick. Tamsin rows her out to guide the ferry in, once the lamp is lit.');
    },
    act: (api) => SCRIPTS['harbour.boat'].look(api),
    use: say('Tamsin would have my ears if I put anything in her boat.'),
  },
  'harbour.bell': {
    look: say('The harbour bell. Rung for weddings, storms, and lost dogs.'),
    act: async (api) => {
      api.sound('bell');
      api.shake(4);
      if (!api.s.flags.rangBell) {
        api.s.flags.rangBell = true;
        await api.say('tamsin', 'That’s not a wedding and it’s not a storm, Wren.');
      } else await api.say('wren', 'BONG. Very satisfying. Not useful.');
    },
    use: say('The bell does not need that.'),
  },
  'harbour.basket': {
    look: say('Tamsin’s herring basket. One fat herring left on top.'),
    act: async (api) => {
      if (hasItem(api.s, 'herring')) return api.say('wren', 'One herring is plenty.');
      api.s.flags.basketEmpty = true;
      api.give('herring');
      api.solve('herring');
      api.remember('tamsin', 'Took a herring without asking', -1);
      api.sound('pickup');
      await api.say('tamsin', 'Oi! ...I saw that.');
    },
    use: say('I’m not putting that in with the fish.'),
  },
  'harbour.notice': {
    look: async (api) => {
      await api.say('wren', '“FERRY: fog-run tonight. Watch for the green light.”');
      await api.say('wren', 'Underneath, in Hobb’s scrawl: “Lamp oil at Pell’s. Do NOT feed the Admiral.”');
    },
    act: (api) => SCRIPTS['harbour.notice'].look(api),
    use: say('Pinning that up won’t help anybody.'),
  },
  'harbour.lighthouse': {
    look: say('Dark as a closed eye. Mum’s ferry is out there somewhere in the fog.'),
    act: (api) => SCRIPTS['harbour.lighthouse'].look(api),
    use: say('It’s a mile up a cliff. I’ll need to walk there.'),
  },
  'harbour.lamppost': {
    look: say('The quay lamp. Tiny and brave. The lighthouse should be doing this, only bigger.'),
    act: (api) => SCRIPTS['harbour.lamppost'].look(api),
    use: async (api, item) => {
      if (item === 'dampmatches') return api.say('wren', 'The glass is sealed. I can’t get the matches near the flame.');
      return api.say('wren', 'Nothing to do with that here.');
    },
  },

  // ---------- Chandlery ----------
  'chandlery.pell': {
    look: say('Pell, the chandler. Tall as a mast and blind as a mole without his spectacles.'),
    act: (api) => CONVERSATIONS.pell(api),
    use: async (api, item) => {
      if (item === 'spectacles') return CONVERSATIONS.pell(api);
      if (item === 'herring') return api.say('pell', 'Is that... a small grey cat? No. A fish. I think.');
      if (item === 'key') return api.say('pell', 'Hobb’s key! So the gull gave it up. You’re a wonder.');
      return api.say('pell', 'I can’t see what that is, so I’m going to say no.');
    },
  },
  'chandlery.hookrack': {
    look: say('A long boathook on the wall. Good for fishing things out of deep water.'),
    act: async (api) => {
      if (!api.s.flags.metPell) {
        await api.say('wren', 'I shouldn’t take it without asking Pell first.');
        return;
      }
      await api.say('wren', 'I’d better ask him for it properly.');
    },
    use: say('It’s fine where it is until Pell says otherwise.'),
  },
  'chandlery.stove': {
    look: say('A fat iron stove, roaring. The warmest thing on the whole island.'),
    act: say('Toasty. My mittens are already steaming.'),
    use: async (api, item) => {
      if (item === 'dampmatches') {
        api.take('dampmatches');
        api.sound('sizzle');
        await api.say('wren', 'I lay the matches on the warm hob... they hiss, curl, and dry.');
        api.give('matches');
        api.solve('matches');
        await api.say('pell', 'Drying matches on my stove? Clever. Hobb never thought of that.');
        api.remember('pell', 'Dried the tower matches on his stove', 0);
        return;
      }
      if (item === 'herring') return api.say('pell', 'Don’t you dare cook a fish in my shop.');
      return api.say('wren', 'I’d rather not set fire to that.');
    },
  },
  'chandlery.jars': {
    look: say('Jars of tar, wax, nails, buttons, and one marked “MYSTERY”. Pell sells everything.'),
    act: say('Mystery jar is rattling. I’ll leave it.'),
    use: say('Those jars are full enough.'),
  },
  'chandlery.window': {
    look: say('Through the salt crust: the dark lighthouse, and fog rolling in like milk.'),
    act: (api) => SCRIPTS['chandlery.window'].look(api),
    use: say('The window doesn’t need anything.'),
  },
  'chandlery.ledger': {
    look: async (api) => {
      await api.say('wren', 'Pell’s ledger. “Hobb: oil ration, 1 flask, held until called for.”');
    },
    act: (api) => SCRIPTS['chandlery.ledger'].look(api),
    use: say('I won’t scribble in Pell’s ledger.'),
  },

  'chandlery.bosun': {
    look: say('Bosun, Pell’s cat, asleep on the barrel. He has been asleep since about last Tuesday.'),
    act: async (api) => {
      api.sound('click');
      await api.say('wren', 'I scratch Bosun behind the ears. He purrs like a very small outboard motor.');
      if (!remembers(api.s, 'pell', 'Gave Bosun a scratch')) {
        await api.say('pell', 'He doesn’t let just anyone do that, you know.');
        api.remember('pell', 'Gave Bosun a scratch', 0);
      }
    },
    use: async (api, item) => {
      if (item === 'herring') return api.say('wren', 'Bosun opens one eye at the herring. Sorry, Bosun. The Admiral needs it more.');
      return api.say('wren', 'Bosun is not interested in anything that isn’t fish.');
    },
  },

  // ---------- Tide pools ----------
  'tidepools.pool': {
    look: async (api) => {
      if (!api.s.flags.gotSpecs) await api.say('wren', 'Something glints at the bottom of the deep pool. Two round somethings, on a bridge.');
      else await api.say('wren', 'Just anemones now, waving at me.');
    },
    act: async (api) => {
      if (!api.s.flags.gotSpecs) await api.say('wren', 'Too deep to reach. My arm’s not long enough and the water’s freezing.');
      else await api.say('wren', 'Nothing else down there but a grumpy limpet.');
    },
    use: async (api, item) => {
      if (item === 'boathook' && !api.s.flags.gotSpecs) {
        api.sound('splash');
        await api.say('wren', 'I fish about with the boathook... got them!');
        api.s.flags.gotSpecs = true;
        api.give('spectacles');
        api.solve('specs');
        return;
      }
      if (item === 'herring') return api.say('wren', 'The anemones are fed already, thank you.');
      return api.say('wren', 'That would just get wet.');
    },
  },
  'tidepools.pebbles': {
    look: say('Something green and flat among the pebbles, catching the last of the light.'),
    act: async (api) => {
      api.s.flags.gotGlass = true;
      api.give('greenpane');
      api.solve('glass');
      api.sound('pickup');
      await api.say('wren', 'A pane of green glass, worn smooth! The lamp’s lost pane, washed all the way down here.');
    },
    use: say('Better to just pick it up.'),
  },
  'tidepools.crab': {
    look: say('A crab, sideways and suspicious of me.'),
    act: async (api) => {
      api.sound('click');
      await api.say('wren', 'It nips at my boot and retreats, victorious.');
    },
    use: async (api, item) => {
      if (item === 'herring') return api.say('wren', 'The crab looks at the herring. The herring looks at the crab. Neither blinks.');
      return api.say('wren', 'The crab is not interested in trade.');
    },
  },
  'tidepools.wreck': {
    look: async (api) => {
      await api.say('wren', 'The ribs of the Bittern. Orrin Vale’s boat. It went down the winter the lamp failed once before.');
      api.s.flags.sawWreck = true;
    },
    act: (api) => SCRIPTS['tidepools.wreck'].look(api),
    use: say('Let it rest.'),
  },

  // ---------- Cliff path ----------
  'cliff.stone': {
    look: async (api) => {
      await api.say('wren', '“ORRIN VALE. Ferryman. He knew the way home in any fog.”');
      if (!api.s.flags.readStone) {
        api.s.flags.readStone = true;
        await api.say('wren', 'Tamsin’s husband. She never says his name.');
      }
    },
    act: (api) => SCRIPTS['cliff.stone'].look(api),
    use: say('The stone doesn’t need anything from me but remembering.'),
  },
  'cliff.admiral': {
    look: say('The Admiral: the largest, rudest gull on the island. He’s sitting on something brass.'),
    act: (api) => CONVERSATIONS.admiral(api),
    use: async (api, item) => {
      if (item === 'herring' && !isSolved(api.s, 'key')) {
        api.take('herring');
        api.sound('gull');
        const poked = remembers(api.s, 'admiral', 'Poked his nest with a boathook');
        await api.say('admiral', poked ? 'KRAAK. (He snatches the herring and drops the key on your foot. Pointedly.)' : 'KRAAK! (A fair trade. The key clatters down from the nest.)');
        api.give('key');
        api.solve('key');
        api.remember('admiral', poked ? 'Traded, but still cross about the poke' : 'Traded the key for a herring, fair and square', 0);
        return;
      }
      if (item === 'boathook') {
        api.sound('gull');
        api.shake(6);
        await api.say('admiral', 'KRAAK!! (He pecks the hook until I let go of it. He will remember this.)');
        api.remember('admiral', 'Poked his nest with a boathook', -1);
        return;
      }
      if (item === 'spectacles' || item === 'key' || item === 'greenpane') return api.say('admiral', 'Kraak? (Shiny. He is very interested. I am very not giving it.)');
      return api.say('admiral', 'Kraak. (Unimpressed.)');
    },
  },
  'cliff.nest': {
    look: async (api) => {
      if (isSolved(api.s, 'key')) await api.say('wren', 'A nest of driftwood, bottle tops, and one teaspoon. The key is gone from it now.');
      else await api.say('wren', 'Bottle tops, a teaspoon, a doll’s shoe... and the keeper’s brass key, glinting.');
    },
    act: say('Too high to climb, and the Admiral is guarding it.'),
    use: (api, item) => SCRIPTS['cliff.admiral'].use(api, item),
  },
  'cliff.sign': {
    look: say('“HARBOUR ←   → LIGHT.” Someone has added “GULLS ↑” in chalk.'),
    act: (api) => SCRIPTS['cliff.sign'].look(api),
    use: say('The sign is pointing well enough already.'),
  },
  'cliff.door': {
    look: async (api) => api.say('wren', api.s.flags.doorOpen ? 'The lighthouse door, open and waiting.' : 'The lighthouse door. Locked tight.'),
    act: async (api) => {
      if (api.s.flags.doorOpen) return api.go('lighthouse', 'cliff');
      await api.say('wren', 'Locked. Hobb’s key is the only one.');
    },
    use: async (api, item) => {
      if (item === 'key') {
        api.take('key');
        api.sound('unlock');
        api.s.flags.doorOpen = true;
        api.solve('door');
        await api.say('wren', 'Clunk. The keeper’s key turns. The door groans open.');
        return api.go('lighthouse', 'cliff');
      }
      return api.say('wren', 'That won’t open a lighthouse.');
    },
  },

  // ---------- Lighthouse ground floor ----------
  'lighthouse.drum': {
    look: say('The oil drum. Empty: rings like a bell when I knock. Pell has the ration.'),
    act: say('Bonnng. Definitely empty.'),
    use: say('The drum is for storage, the burner is upstairs.'),
  },
  'lighthouse.log': {
    look: async (api) => {
      await api.say('wren', 'Keeper’s log, last entry: “Gale. Green pane blown clean out. Lost to the cove.”');
      await api.say('wren', '“Do not burn the red. Red is for keep-away. The ferry will turn back.”');
      api.s.flags.readLog = true;
      api.s.flags.knowsGreen = true;
    },
    act: (api) => SCRIPTS['lighthouse.log'].look(api),
    use: say('The log is for writing in, and I don’t know Hobb’s handwriting.'),
  },
  'lighthouse.matchbox': {
    look: say('A box of matches on the shelf, swollen with damp.'),
    act: async (api) => {
      api.s.flags.gotMatches = true;
      api.give('dampmatches');
      api.sound('pickup');
      await api.say('wren', 'Damp right through. These wouldn’t light a birthday candle.');
    },
    use: say('Better to just take them.'),
  },
  'lighthouse.coat': {
    look: say('Hobb’s oilskin. The pockets hold a pipe, a pencil, and a note: “feed the Admiral NOTHING.”'),
    act: say('It’s three sizes too big. I’ll leave it for Hobb.'),
    use: say('Hobb’s pockets are full enough.'),
  },

  // ---------- Lamp room ----------
  'lamproom.lens': {
    look: async (api) => {
      const f = api.s.flags;
      const parts = [f.oilFilled ? 'the burner is full of oil' : 'the burner is dry', f.pane ? `the ${f.pane} pane is in the frame` : 'the pane frame is empty'];
      await api.say('wren', `The great lens, tall as two of me. Right now ${parts.join(', and ')}.`);
    },
    act: async (api) => {
      const f = api.s.flags;
      if (!f.oilFilled) return api.say('wren', 'The burner’s bone dry. It needs oil first.');
      if (!f.pane) return api.say('wren', 'The colour frame is empty. A plain white light would only confuse the ferry.');
      return api.say('wren', 'Everything’s ready. I need a flame.');
    },
    use: async (api, item) => {
      const f = api.s.flags;
      if (item === 'oil') {
        api.take('oil');
        f.oilFilled = true;
        api.sound('pour');
        return api.say('wren', 'Glug, glug. The burner drinks the oil and the wick darkens with it.');
      }
      if (item === 'greenpane' || item === 'redpane') {
        const colour = item === 'greenpane' ? 'green' : 'red';
        if (f.pane) {
          const old = f.pane === 'green' ? 'greenpane' : 'redpane';
          api.give(old);
        }
        api.take(item);
        f.pane = colour;
        api.sound('glass');
        return api.say('wren', colour === 'green' ? 'Orrin’s green pane slides into the frame. A perfect fit.' : 'The red pane clicks into the frame. Red as a warning.');
      }
      if (item === 'dampmatches') return api.say('wren', 'Scritch. Scritch. Nothing. They’re too damp to strike.');
      if (item === 'matches') {
        if (!f.oilFilled) return api.say('wren', 'There’s nothing to burn yet. The burner is dry.');
        if (!f.pane) return api.say('wren', 'Wait. The colour frame is empty. The ferry needs to know which way is home.');
        api.take('matches');
        api.solve('lamp');
        api.sound('ignite');
        await api.say('wren', 'Scratch... FWOOM. The lamp catches, and the great lens begins to turn.');
        return api.end();
      }
      return api.say('wren', 'That doesn’t belong in the lamp.');
    },
  },
  'lamproom.rack': {
    look: say('A rack for coloured panes. Only the red one is left in it.'),
    act: async (api) => {
      api.s.flags.gotRed = true;
      api.give('redpane');
      api.sound('glass');
      await api.say('wren', 'I take the red pane. Red means keep away, though...');
    },
    use: async (api, item) => {
      if (item === 'redpane' || item === 'greenpane') {
        api.take(item);
        if (item === 'redpane') api.s.flags.gotRed = false;
        return api.say('wren', 'Back in the rack it goes.');
      }
      return api.say('wren', 'The rack only holds panes.');
    },
  },
  'lamproom.telescope': {
    look: async (api) => {
      await api.say('wren', 'Through the telescope: two tiny lights in the fog, rocking. The ferry! It’s waiting for a signal.');
    },
    act: (api) => SCRIPTS['lamproom.telescope'].look(api),
    use: say('The telescope works best with an eye in it.'),
  },
  'lamproom.sea': {
    look: say('Fog to the horizon, and the black teeth of the Gullhaven rocks underneath it.'),
    act: (api) => SCRIPTS['lamproom.sea'].look(api),
    use: say('I can’t throw that far.'),
  },
};

/** A hotspot with no script still answers in Wren's voice. */
export function scriptFor(roomId, spotId) {
  return SCRIPTS[`${roomId}.${spotId}`] ?? {};
}
