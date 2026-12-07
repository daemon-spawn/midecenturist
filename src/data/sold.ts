export type SoldPiece = { id: number; name: string; soldIn: string; note: string; image?: string };

const shot = (set: string, n: number) => `/images/${set}/${set}-${String(n).padStart(2, '0')}.jpg`;

// Stand-in photos from the existing shoots so the gallery can be judged with real imagery.
// They are NOT confirmed sold pieces: swap for the client's real sold photos.
const images = [
  shot('collection', 4), shot('suede-chairs', 8), shot('office-couch', 5), shot('oldschool-chairs', 8),
  shot('suede-couch', 2), shot('collection', 13), shot('chairs', 5), shot('suede-chairs', 3),
  shot('collection', 22), shot('office-couch', 1), shot('oldschool-chairs', 2), shot('suede-couch', 6),
  shot('collection', 9), shot('chairs', 4), shot('suede-chairs', 4), shot('collection', 32),
  shot('office-couch', 3), shot('suede-couch', 3), shot('collection', 15), shot('oldschool-chairs', 4),
  shot('suede-chairs', 9), shot('collection', 26), shot('chairs', 2), shot('collection', 33),
];

// Placeholder archive: replace with real sold pieces (name, year sold, a short note, an image).
export const soldPieces: SoldPiece[] = Array.from({ length: 24 }, (_, i) => ({
  id: i + 1,
  name: `[SOLD PIECE ${String(i + 1).padStart(2, '0')} NAME]`,
  soldIn: '[YEAR SOLD]',
  note: '[A line or two about the piece: its maker, its year, and what was restored before it found its home.]',
  image: images[i],
}));
