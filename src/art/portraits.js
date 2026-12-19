import { Graphics } from 'pixi.js';
import { C, INK } from './theme.js';
import { shape, shade } from './draw.js';

/* ---------- Chân dung (minh họa cách điệu) ---------- */
/* Gốc tọa độ: giữa cằm và cổ áo. Đầu nằm phía y âm, thân phía y dương. */

function drawHead(g) {
  shape(g, [-17, -22, 17, -22, 19, 14, -19, 14], C.skinShade, 3); // cổ
  shape(g, [-44, -112, -26, -134, 22, -135, 43, -114, 45, -72, 36, -38, 14, -14, -8, -12, -32, -32, -43, -64], C.skin);
  shade(g, [12, -130, 40, -112, 42, -72, 34, -40, 14, -17, 2, -16, 20, -42, 25, -72, 20, -100], C.skinShade);
  // lông mày, mắt
  g.moveTo(-31, -86).lineTo(-8, -89).stroke(INK(4));
  g.moveTo(9, -89).lineTo(31, -85).stroke(INK(4));
  g.moveTo(-27, -76).lineTo(-12, -77).stroke(INK(3));
  g.moveTo(12, -77).lineTo(27, -75).stroke(INK(3));
  g.circle(-19, -74, 3.5).fill(C.ink);
  g.circle(19, -73, 3.5).fill(C.ink);
  // mũi, miệng
  g.moveTo(2, -78).lineTo(8, -50).lineTo(-4, -47).stroke(INK(3));
  g.moveTo(-14, -32).quadraticCurveTo(0, -36, 15, -32).stroke(INK(3));
  g.moveTo(-7, -23).lineTo(8, -23).stroke(INK(2));
}

function drawCoat(g, color, shadow) {
  shape(g, [-128, 210, -112, 62, -78, 20, -26, 0, 26, 0, 78, 20, 112, 62, 128, 210], color, 5);
  shade(g, [30, 6, 76, 24, 108, 64, 123, 206, 62, 206, 70, 90], shadow);
  g.moveTo(-78, 80).lineTo(-86, 208).stroke(INK(3));
  g.moveTo(78, 80).lineTo(86, 208).stroke(INK(3));
}

/** Robert Boyle: tóc giả xoăn dài, khăn cổ trắng thế kỷ 17 */
export function drawBoyle() {
  const g = new Graphics();
  const hair = 0x7a4f2b;
  const curls = [
    [-40, -118, 30], [0, -134, 32], [40, -118, 30],
    [-56, -86, 28], [56, -86, 28], [-60, -48, 29], [60, -48, 29],
    [-64, -10, 30], [64, -10, 30], [-58, 28, 28], [58, 28, 28],
  ];
  for (const [x, y, r] of curls) g.circle(x, y, r).fill(hair).circle(x, y, r).stroke(INK(4));
  for (const [x, y] of [[-62, -48], [62, -48], [-64, -10], [64, -10], [-56, 28], [56, 28]]) {
    g.moveTo(x + 11, y).arc(x, y, 11, 0, Math.PI * 1.5).stroke({ width: 3, color: C.woodDark });
  }
  drawCoat(g, C.woodDark, 0x321e10);
  drawHead(g);
  // lọn tóc trước trán
  shape(g, [-48, -92, -46, -126, -20, -146, 2, -138, 24, -146, 48, -124, 48, -94, 32, -116, 4, -120, -4, -130, -14, -116, -34, -112], hair);
  // khăn jabot
  shape(g, [-28, 0, 0, 12, 28, 0, 32, 62, 12, 54, 0, 72, -12, 54, -32, 62], C.white);
  shade(g, [3, 15, 25, 5, 28, 54, 12, 49, 3, 62], C.whiteShade);
  return g;
}

/** Jacques Charles: tóc phấn cuộn hai bên, áo teal cổ cao thế kỷ 18 */
export function drawCharles() {
  const g = new Graphics();
  const hair = 0xd5cab0;
  shape(g, [-52, -108, -30, -144, 28, -146, 54, -108, 52, -40, 34, -20, -34, -20, -52, -40], hair);
  drawCoat(g, C.rust, 0x66321f);
  drawHead(g);
  shape(g, [-47, -90, -45, -122, -22, -142, 18, -146, 44, -124, 47, -90, 32, -114, 2, -122, -30, -112], hair);
  g.moveTo(-26, -128).quadraticCurveTo(0, -142, 30, -130).stroke(INK(2));
  for (const s of [-1, 1]) {
    for (const y of [-76, -52]) {
      g.ellipse(s * 52, y, 17, 12).fill(hair).ellipse(s * 52, y, 17, 12).stroke(INK(3));
      g.ellipse(s * 52, y, 7, 4).stroke(INK(2));
    }
  }
  shape(g, [-30, -4, 0, 12, 30, -4, 18, 56, 0, 64, -18, 56], C.white);
  shape(g, [-48, 6, -26, -8, -14, 68, -44, 46], C.woodDark, 3);
  shape(g, [48, 6, 26, -8, 14, 68, 44, 46], C.woodDark, 3);
  for (const y of [92, 126, 160]) g.circle(-24, y, 6).fill(C.gold).circle(-24, y, 6).stroke(INK(2));
  return g;
}

/** Émile Clapeyron: tóc ngắn gợn sóng, tóc mai, cà vạt đen thế kỷ 19 */
export function drawClapeyron() {
  const g = new Graphics();
  const hair = 0x2f2119;
  drawCoat(g, C.tealDark, 0x183433);
  drawHead(g);
  shape(g, [-50, -76, -54, -118, -34, -146, -6, -142, 14, -154, 44, -136, 54, -108, 48, -74, 40, -104, 20, -118, -6, -112, -22, -122, -42, -100], hair);
  g.moveTo(-30, -132).quadraticCurveTo(-4, -124, 14, -142).stroke({ width: 3, color: C.woodLight });
  shape(g, [-47, -82, -37, -84, -33, -40, -43, -48], hair, 2);
  shape(g, [47, -82, 37, -84, 33, -40, 43, -48], hair, 2);
  shape(g, [-34, -26, -10, 6, -30, 24], C.white, 3);
  shape(g, [34, -26, 10, 6, 30, 24], C.white, 3);
  shape(g, [-26, 8, 0, 2, 26, 8, 14, 52, -14, 52], C.ink, 3);
  shape(g, [-52, 10, -28, -4, -12, 96, -48, 56], 0x2b5857, 3);
  shape(g, [52, 10, 28, -4, 12, 96, 48, 56], 0x1d3f3e, 3);
  return g;
}

/** Evangelista Torricelli: tóc đen dài ngang vai, ria và râu cằm, cổ áo ren rộng thế kỷ 17 */
export function drawTorricelli() {
  const g = new Graphics();
  const hair = 0x2a1b14;
  shape(g, [-56, -104, -40, -140, 0, -152, 40, -140, 56, -104, 62, -30, 66, 20, -66, 20, -62, -30], hair);
  drawCoat(g, 0x2c2a2a, 0x151414);
  drawHead(g);
  shape(g, [-47, -92, -42, -128, -14, -146, 22, -144, 46, -124, 47, -92, 30, -112, 4, -118, -22, -110], hair);
  // ria mép + râu cằm
  shape(g, [-20, -42, -4, -46, 0, -42, 4, -46, 20, -42, 8, -35, -8, -35], hair, 2);
  shape(g, [-6, -26, 6, -26, 5, -12, -5, -12], hair, 2);
  // cổ áo ren rộng
  shape(g, [-62, 8, -30, -10, 0, 0, 30, -10, 62, 8, 52, 38, 0, 24, -52, 38], C.white);
  shade(g, [8, 8, 30, -6, 60, 10, 50, 36, 8, 22], C.whiteShade);
  for (let x = -48; x <= 48; x += 16) g.circle(x, 28 - Math.abs(x) * 0.12, 2.5).fill(C.whiteShade);
  return g;
}

/** Guillaume Amontons: tóc giả dài rẽ ngôi, khăn cổ buộc nút (minh họa cách điệu) */
export function drawAmontons() {
  const g = new Graphics();
  const hair = 0x55483d;
  shape(g, [-50, -122, -24, -146, 0, -138, 24, -146, 50, -122, 66, -70, 62, -20, 80, 34, 52, 56, 30, 20, -30, 20, -52, 56, -80, 34, -62, -20, -66, -70], hair);
  for (const s of [-1, 1]) {
    g.moveTo(s * 52, -96).bezierCurveTo(s * 66, -60, s * 44, -40, s * 62, -8).stroke(INK(2));
    g.moveTo(s * 60, 0).bezierCurveTo(s * 72, 16, s * 52, 28, s * 66, 40).stroke(INK(2));
  }
  drawCoat(g, 0x454b3c, 0x2b3027);
  drawHead(g);
  shape(g, [-47, -88, -44, -124, -22, -142, 0, -130, 22, -142, 45, -124, 47, -88, 30, -116, 0, -122, -30, -116], hair);
  shape(g, [-24, -2, 0, 10, 24, -2, 20, 24, 0, 18, -20, 24], C.white, 3);
  shape(g, [-14, 20, 0, 18, 14, 20, 20, 82, 0, 68, -20, 82], C.white, 3);
  return g;
}

/** Joseph Louis Gay-Lussac thời trẻ: tóc ngắn bù, cổ áo cao và cà vạt trắng đầu thế kỷ 19 */
export function drawGayLussac() {
  const g = new Graphics();
  const hair = 0x8a5a33;
  drawCoat(g, 0x2f4152, 0x1e2b38);
  drawHead(g);
  shape(g, [-52, -70, -54, -116, -36, -142, -14, -140, -2, -154, 22, -142, 40, -144, 56, -112, 50, -70, 42, -108, 20, -112, 8, -124, -10, -110, -34, -118, -42, -96], hair);
  shape(g, [-47, -84, -37, -86, -34, -44, -44, -52], hair, 2);
  shape(g, [47, -84, 37, -86, 34, -44, 44, -52], hair, 2);
  shape(g, [-30, -20, -12, 4, -40, 30], 0x2f4152, 4);
  shape(g, [30, -20, 12, 4, 40, 30], 0x2f4152, 4);
  shape(g, [-22, -8, 22, -8, 18, 18, 30, 58, 0, 40, -30, 58, -18, 18], C.white, 3);
  g.moveTo(-18, 6).lineTo(18, 6).stroke(INK(2));
  for (const y of [86, 120, 154]) g.circle(30, y, 6).fill(C.gold).circle(30, y, 6).stroke(INK(2));
  return g;
}

/** William Thomson thời trẻ: tóc nâu rẽ ngôi, tóc mai dài, cổ áo trắng và cà vạt đen */
export function drawThomson() {
  const g = new Graphics();
  const hair = 0x4a3524;
  const coat = 0x3b3f4d;
  drawCoat(g, coat, 0x252835);
  drawHead(g);
  shape(g, [-50, -84, -54, -122, -34, -148, 0, -154, 34, -148, 54, -122, 50, -84, 42, -112, 22, -126, -4, -122, -24, -128, -42, -110], hair);
  g.moveTo(-6, -150).quadraticCurveTo(-4, -134, -16, -124).stroke(INK(2));
  shape(g, [-47, -82, -36, -84, -30, -32, -40, -24, -48, -44], hair, 2);
  shape(g, [47, -82, 36, -84, 30, -32, 40, -24, 48, -44], hair, 2);
  shape(g, [-30, -20, -12, 4, -40, 30], coat, 4);
  shape(g, [30, -20, 12, 4, 40, 30], coat, 4);
  shape(g, [-22, -8, 22, -8, 18, 16, -18, 16], C.white, 3);
  shape(g, [-14, 10, 14, 10, 8, 42, 0, 52, -8, 42], C.ink, 3);
  return g;
}

/** Rudolf Clausius: trán cao, tóc lùi, ria mép và râu quai nón ngắn, áo choàng màu nâu */
export function drawClausius() {
  const g = new Graphics();
  const hair = 0x2a1d14;
  const coat = 0x4a3d30;
  drawCoat(g, coat, 0x30271e);
  drawHead(g);
  shape(g, [-48, -96, -46, -128, -22, -146, 18, -146, 44, -128, 48, -96, 40, -116, 22, -128, 0, -126, -22, -128, -40, -116], hair);
  shape(g, [-44, -70, -40, -34, -16, -4, 0, 2, 16, -4, 40, -34, 44, -70, 36, -46, 16, -32, 0, -28, -16, -32, -36, -46], hair, 3);
  shape(g, [-20, -46, 0, -41, 20, -46, 14, -34, 0, -33, -14, -34], hair, 2);
  g.moveTo(-8, -29).lineTo(8, -29).stroke({ width: 2, color: 0x1a1008 });
  shape(g, [-30, -20, -12, 4, -40, 30], coat, 4);
  shape(g, [30, -20, 12, 4, 40, 30], coat, 4);
  shape(g, [-22, 2, 22, 2, 18, 24, -18, 24], C.white, 3);
  shape(g, [-14, 20, 14, 20, 8, 52, 0, 60, -8, 52], C.ink, 3);
  return g;
}

/** Bảng chân dung theo id, dùng cho hộp thoại */
export const portraits = {
  amontons: drawAmontons,
  gaylussac: drawGayLussac,
  boyle: drawBoyle,
  charles: drawCharles,
  clapeyron: drawClapeyron,
  clausius: drawClausius,
  thomson: drawThomson,
  torricelli: drawTorricelli,
};
