// Room painter registry: for each room, the one-off background painting (cached to an offscreen
// canvas), the live layer drawn each frame, an optional front layer over the characters, and the
// colour of the light that rims Wren there.

import { makeRng, hashString } from '../../core/rng.js';
import { paintHarbour, liveHarbour, harbourLight } from './harbour.js';
import { paintChandlery, liveChandlery, frontChandlery, chandleryLight } from './chandlery.js';
import { paintTidepools, liveTidepools, tidepoolsLight } from './tidepools.js';
import { paintCliff, liveCliff, cliffLight } from './cliff.js';
import { paintLighthouse, liveLighthouse, lighthouseLight } from './lighthouse.js';
import { paintLamproom, liveLamproom, lamproomLight } from './lamproom.js';

export const ROOM_PAINTERS = {
  harbour: { paint: paintHarbour, live: liveHarbour, light: harbourLight },
  chandlery: { paint: paintChandlery, live: liveChandlery, front: frontChandlery, light: chandleryLight },
  tidepools: { paint: paintTidepools, live: liveTidepools, light: tidepoolsLight },
  cliff: { paint: paintCliff, live: liveCliff, light: cliffLight },
  lighthouse: { paint: paintLighthouse, live: liveLighthouse, light: lighthouseLight },
  lamproom: { paint: paintLamproom, live: liveLamproom, light: lamproomLight },
};

const cache = {};

/** Paint a room once into an offscreen canvas; later calls reuse it. */
export function roomBackground(id) {
  if (!cache[id]) {
    const c = document.createElement('canvas');
    c.width = 1280;
    c.height = 640;
    ROOM_PAINTERS[id].paint(c.getContext('2d'), makeRng(hashString(id)));
    cache[id] = c;
  }
  return cache[id];
}

/** Small copies of each painting for the journal's chart page. */
export function roomThumbnails(ids) {
  const out = {};
  for (const id of ids) {
    const c = document.createElement('canvas');
    c.width = 312;
    c.height = 156;
    c.getContext('2d').drawImage(roomBackground(id), 0, 0, 312, 156);
    out[id] = c;
  }
  return out;
}
