// ============================================================
// CUSTOMIZE HERE — security node challenges and final reveal
// ============================================================
//
// Edit BINGO_TILES to set each hacking challenge shown on the tile front.
// When a node is bypassed, the tile flips to confirm access — the birthday
// present is only revealed after all nodes are cleared (decryption finale).
// ============================================================

export type BingoTile = {
  id: number;
  challenge: string;
};

export const BINGO_TILES: BingoTile[] = [
  { id: 1, challenge: "Ge ditt nummer eller instagram till någon" },
  { id: 2, challenge: "Ta en shot" },
  { id: 3, challenge: "Dra igång en hejarramsa" },
  { id: 4, challenge: "Vinn en omgång pingis" },
  { id: 5, challenge: "Be någon ta en gruppbild av oss" },
  { id: 6, challenge: "Skåla med någon du inte känner" },
  { id: 7, challenge: "Lägg upp en story" },
  { id: 8, challenge: "Håll ett tal till oss" },
  { id: 9, challenge: "Ge en främling en komplimang" },
  { id: 10, challenge: "Starta vågen" },
  { id: 11, challenge: "Flirta med någon" },
  { id: 12, challenge: "Ge en utmaning till någon annan" },
];

export const TOTAL_TILES = BINGO_TILES.length;

// Final message revealed after the decryption animation completes.
export const FINAL_GIFT_MESSAGE = {
  title: "Mission completed.",
  subtitle: "Nu kan du få din födelsedagspresent. ❤️",
};
