export type CardAccent = {
  border: string;
  glow: string;
  text: string;
};

export const CARD_ACCENTS: readonly CardAccent[] = [
  { border: 'rgba(125, 211, 252, 0.55)', glow: 'rgba(56, 189, 248, 0.22)', text: '#7dd3fc' },
  { border: 'rgba(196, 181, 253, 0.55)', glow: 'rgba(167, 139, 250, 0.22)', text: '#c4b5fd' },
  { border: 'rgba(110, 231, 183, 0.5)', glow: 'rgba(52, 211, 153, 0.2)', text: '#6ee7b7' },
  { border: 'rgba(252, 211, 77, 0.5)', glow: 'rgba(251, 191, 36, 0.18)', text: '#fcd34d' },
  { border: 'rgba(253, 164, 175, 0.5)', glow: 'rgba(251, 113, 133, 0.2)', text: '#fda4af' },
  { border: 'rgba(94, 234, 212, 0.5)', glow: 'rgba(45, 212, 191, 0.18)', text: '#5eead4' },
  { border: 'rgba(165, 180, 252, 0.55)', glow: 'rgba(129, 140, 248, 0.22)', text: '#a5b4fc' },
  { border: 'rgba(253, 186, 116, 0.5)', glow: 'rgba(251, 146, 60, 0.18)', text: '#fdba74' },
  { border: 'rgba(240, 171, 252, 0.5)', glow: 'rgba(232, 121, 249, 0.2)', text: '#f0abfc' },
];

export function accentAt(index: number): CardAccent {
  const accent = CARD_ACCENTS[index % CARD_ACCENTS.length];
  return accent ?? CARD_ACCENTS[0];
}
