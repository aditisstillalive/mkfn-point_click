// Room painter registry: cached background, live layer, front layer, rim light.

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
