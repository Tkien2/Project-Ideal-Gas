/** Màu, font, nét mực dùng chung cho cả game */
export const C = {
  ink: 0x1d130c, night: 0x2a1c12, wall: 0x4a3220, wallDark: 0x3a2617,
  wood: 0x6b4526, woodDark: 0x4a2e19, woodLight: 0x8a5c33,
  gold: 0xc99a45, goldDark: 0x8f6a2c, goldLight: 0xe8c577,
  parchment: 0xe9d6a8, parchmentDark: 0xc9ae77,
  teal: 0x356966, tealDark: 0x234a49, tealLight: 0x6f9b8f,
  skin: 0xd9a77a, skinShade: 0xb47a53, white: 0xeee3c8, whiteShade: 0xbfae8c,
  rust: 0x8c4a2f, mercury: 0xb9bdb8,
};

export const SERIF = ['Playfair Display', 'EB Garamond', 'Times New Roman', 'serif'];
export const INK = (width = 4) => ({ width, color: C.ink, join: 'round', cap: 'round' });
