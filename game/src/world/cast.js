// Who stands where: each non-player character's room, feet position, facing, and speech colour.

import { drawTamsin, drawPell, drawAdmiral } from '../paint/characters.js';

export const SPEAKERS = {
  wren: { name: 'Wren', color: '#ffcf7a' },
  tamsin: { name: 'Tamsin', color: '#ffe36a' },
  pell: { name: 'Pell', color: '#b8e0ff' },
  admiral: { name: 'The Admiral', color: '#f4f4f4' },
};

export const CAST = [
  { id: 'tamsin', room: 'harbour', x: 338, y: 584, scale: 1.14, face: 1, head: 196, draw: drawTamsin },
  { id: 'pell', room: 'chandlery', x: 640, y: 450, scale: 1.18, face: -1, head: 268, draw: drawPell },
  { id: 'admiral', room: 'cliff', x: 760, y: 236, scale: 1.0, face: -1, head: 100, draw: drawAdmiral },
];

export function castIn(roomId) {
  return CAST.filter((c) => c.room === roomId);
}

export function castMember(id) {
  return CAST.find((c) => c.id === id);
}
