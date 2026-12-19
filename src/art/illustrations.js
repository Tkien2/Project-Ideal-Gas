/**
 * Ảnh minh họa cho truyện (vẽ bằng code). Mỗi ảnh là một hàm trả về Container 1280x720.
 * Dùng: illustrations['torricelli-study']()   hoặc qua createIllustrationLayer().show(id)
 * Thêm ảnh mới: viết hàm rồi thêm vào bảng `illustrations` ở cuối file.
 */
import { BlurFilter, Container, Graphics } from 'pixi.js';
import { C, INK } from './theme.js';
import { shape, label } from './draw.js';
import { portraits } from './portraits.js';
import { W, H } from '../core/layout.js';

const lcg = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const BOOKS = [C.rust, C.tealDark, C.goldDark, 0x5a3b24, C.teal, 0x7a5a36, 0x3b2a1d];

/* ---------- Hậu cảnh mờ + ánh sáng cửa sổ ---------- */

/** Căn phòng phía sau, làm mờ để tạo chiều sâu (cửa sổ bên trái, kệ sách bên phải) */
function backdrop({ wall = 0x3f2e20, pump = false, seed = 7, sky = 0xf3dfa6 } = {}) {
  const root = new Container();
  const g = new Graphics();
  const rnd = lcg(seed);
  g.rect(-100, -100, W + 200, H + 200).fill(wall);
  for (let x = -100; x < W + 100; x += 110) g.rect(x, -100, 48, H + 200).fill({ color: 0x000000, alpha: 0.13 });

  const wx = 230; // cửa sổ vòm
  const arch = (r, bottom) => g.moveTo(wx - r, bottom).lineTo(wx - r, 150).arc(wx, 150, r, Math.PI, Math.PI * 2).lineTo(wx + r, bottom).closePath();
  arch(106, 372).fill(C.goldDark);
  arch(92, 360).fill(sky);
  g.moveTo(wx, 58).lineTo(wx, 360).moveTo(wx - 92, 235).lineTo(wx + 92, 235).stroke({ width: 7, color: C.goldDark });
  g.rect(wx - 124, 360, 248, 18).fill(C.woodLight);

  g.rect(880, 70, 360, 410).fill(C.woodDark); // kệ sách
  for (let r = 0; r < 4; r++) {
    const bottom = 170 + r * 100;
    let x = 892;
    while (x < 1224) {
      if (rnd() > 0.88) {
        g.circle(x + 16, bottom - 17, 17).fill({ color: C.tealLight, alpha: 0.7 });
        x += 40;
        continue;
      }
      const w = 12 + rnd() * 16;
      const h = 52 + rnd() * 36;
      g.rect(x, bottom - h, w, h).fill(BOOKS[Math.floor(rnd() * BOOKS.length)]);
      x += w + 2;
    }
    g.rect(880, bottom, 360, 9).fill(C.wood);
  }
  if (pump) { // máy bơm chân không của Boyle
    g.rect(1005, 340, 100, 150).fill(C.wood);
    g.circle(1055, 268, 80).fill({ color: C.tealLight, alpha: 0.5 }).circle(1055, 268, 80).stroke({ width: 6, color: C.ink, alpha: 0.6 });
    g.rect(1040, 350, 30, 100).fill(C.gold).rect(975, 376, 160, 12).fill(C.gold);
  }
  root.addChild(g);
  root.filters = [new BlurFilter({ strength: 7 })];
  return root;
}

/** Lật ngang một lớp để cửa sổ nằm bên phải */
function flip(node, side) {
  if (side === 'right') { node.scale.x = -1; node.x = W; }
  return node;
}

/** Vệt nắng chéo từ cửa sổ xuống bàn, mép sắc kiểu cel-shade */
function lightShaft(side = 'left') {
  const g = new Graphics();
  const wx = 230;
  g.poly([wx - 98, 120, wx + 98, 120, wx + 640, 720, wx + 340, 720]).fill({ color: C.goldLight, alpha: 0.12 });
  g.poly([wx - 30, 140, wx + 60, 140, wx + 560, 720, wx + 420, 720]).fill({ color: C.goldLight, alpha: 0.1 });
  return flip(g, side);
}

/** Khung tối ở mép, tạo cảm giác ống kính */
function frame() {
  return new Graphics()
    .rect(0, 0, W, 46).fill({ color: C.ink, alpha: 0.4 })
    .rect(0, 0, 70, H).fill({ color: C.ink, alpha: 0.18 })
    .rect(W - 70, 0, 70, H).fill({ color: C.ink, alpha: 0.18 });
}

function table(y0 = 440) {
  const g = new Graphics();
  g.rect(-100, y0, W + 200, 38).fill(C.woodLight);
  g.rect(-100, y0 + 38, W + 200, H).fill(C.wood);
  g.rect(-100, y0 + 38, W + 200, 9).fill(C.woodDark);
  g.poly([40, y0, 320, y0, 540, y0 + 38, 260, y0 + 38]).fill({ color: C.goldLight, alpha: 0.25 });
  g.moveTo(-100, y0).lineTo(W + 100, y0).moveTo(-100, y0 + 38).lineTo(W + 100, y0 + 38).stroke(INK(5));
  for (let i = 0; i < 14; i++) {
    const x = (i * 197) % W;
    const y = y0 + 70 + ((i * 53) % 120);
    g.moveTo(x, y).bezierCurveTo(x + 40, y - 5, x + 90, y + 5, x + 140, y).stroke({ width: 2, color: C.ink, alpha: 0.35 });
  }
  return g;
}

/* ---------- Đạo cụ ---------- */

/** Ống thủy tinh một đầu kín (ở trên), gốc ở miệng ống, ống mọc lên phía y âm */
function glassTube(len, w, mercury) {
  const g = new Graphics();
  const r = w / 2;
  const body = () => g.moveTo(-r, 0).lineTo(-r, -len + r).arc(0, -len + r, r, Math.PI, 0).lineTo(r, 0);
  body().closePath().fill({ color: C.tealLight, alpha: 0.3 });
  g.rect(-r, -mercury, w, mercury).fill(C.mercury);
  g.rect(r - 11, -mercury, 11, mercury).fill(0x6f7471);
  g.moveTo(-r, -mercury).lineTo(r, -mercury).stroke(INK(3));
  body().stroke(INK(5));
  g.moveTo(-r + 8, -12).lineTo(-r + 8, -len + r + 8).stroke({ width: 3, color: C.white, alpha: 0.5 });
  return g;
}

/** Chậu thủy ngân: mặt thủy ngân ở y = 0 */
function basin(w = 230) {
  const g = new Graphics();
  const half = w / 2;
  shape(g, [-half, 0, half, 0, half - 15, 40, -half + 15, 40], 0x6f7c78, 5);
  g.poly([half * 0.35, 0, half, 0, half - 15, 40, half * 0.5, 40]).fill(0x3f4b48);
  g.poly([-half, 0, half, 0, half - 15, 40, -half + 15, 40]).stroke(INK(5));
  g.ellipse(0, 0, half, 15).fill(0x8a9893).ellipse(0, 0, half, 15).stroke(INK(4));
  g.ellipse(0, 1, half - 12, 11).fill(C.mercury);
  g.ellipse(half * 0.3, 3, half * 0.4, 4).fill({ color: C.white, alpha: 0.45 });
  return g;
}

/** Bàn tay nắm lấy vật thẳng đứng */
function hand(x, y) {
  const g = new Graphics();
  g.ellipse(x, y, 26, 21).fill(C.skin).ellipse(x, y, 26, 21).stroke(INK(4));
  g.ellipse(x + 20, y - 13, 9, 7).fill(C.skin).ellipse(x + 20, y - 13, 9, 7).stroke(INK(3));
  for (const dy of [-8, 2, 12]) g.moveTo(x - 24, y + dy).lineTo(x - 10, y + dy).stroke(INK(2));
  g.poly([x + 6, y - 2, x + 24, y + 2, x + 20, y + 20, x + 4, y + 16]).fill({ color: C.skinShade });
  return g;
}

/** Ống chữ J lớn của Boyle. Nhánh kín bên trái, nhánh hở bên phải. */
function bigJTube() {
  const g = new Graphics();
  const path = () => g.moveTo(0, 0).lineTo(0, 300).bezierCurveTo(0, 352, 80, 352, 80, 300).lineTo(80, 60);
  path().stroke({ width: 30, color: C.ink, cap: 'round', join: 'round' });
  path().stroke({ width: 20, color: 0x86aaa0, cap: 'round', join: 'round' });
  g.moveTo(0, 168).lineTo(0, 300).bezierCurveTo(0, 352, 80, 352, 80, 300).lineTo(80, 214)
    .stroke({ width: 14, color: C.mercury, cap: 'butt', join: 'round' });
  g.moveTo(-4, 40).lineTo(-4, 140).stroke({ width: 3, color: C.white, alpha: 0.55 });
  g.moveTo(84, 80).lineTo(84, 190).stroke({ width: 3, color: C.white, alpha: 0.55 });
  return g;
}

/** Cây thước gỗ chia vạch, dựng đứng */
function ruler(h) {
  const g = new Graphics();
  shape(g, [0, 0, 30, 0, 30, h, 0, h], 0xd8b878, 4);
  for (let y = 12; y < h; y += 14) g.moveTo(0, y).lineTo(y % 70 === 12 ? 18 : 10, y).stroke(INK(2));
  return g;
}

function candle(x, y) {
  const g = new Graphics();
  g.circle(x, y - 110, 150).fill({ color: C.goldLight, alpha: 0.09 }).circle(x, y - 110, 85).fill({ color: C.goldLight, alpha: 0.13 });
  shape(g, [x - 18, y, x + 18, y, x + 18, y - 90, x - 18, y - 90], C.parchment, 4);
  g.poly([x + 6, y, x + 18, y, x + 18, y - 90, x + 6, y - 90]).fill(C.parchmentDark);
  g.poly([x - 18, y, x + 18, y, x + 18, y - 90, x - 18, y - 90]).stroke(INK(4)); // viền nằm trên bóng
  g.ellipse(x, y - 112, 10, 18).fill(C.goldLight).ellipse(x, y - 112, 10, 18).stroke(INK(3));
  g.ellipse(x, y - 108, 4, 9).fill(C.white);
  return g;
}

function quillAndInk(x, y) {
  const g = new Graphics();
  shape(g, [x - 24, y, x + 24, y, x + 20, y - 36, x - 20, y - 36], 0x241a14, 4);
  // lông ngỗng: thân + phiến lông thon dài dọc theo thân
  const sx = x; const sy = y - 30; const L = 178;
  const d = [110 / L, -140 / L]; const n = [140 / L, 110 / L];
  const at = (t, w) => [sx + d[0] * t + n[0] * w, sy + d[1] * t + n[1] * w];
  const vane = [];
  for (const [t, w] of [[50, 6], [90, 15], [130, 14], [165, 7], [178, 0]]) vane.push(...at(t, -w));
  for (const [t, w] of [[165, 7], [130, 14], [90, 15], [50, 6]].reverse().slice(0)) vane.push(...at(t, w));
  shape(g, vane, C.white, 3);
  g.moveTo(sx, sy).lineTo(...at(178, 0)).stroke({ width: 4, color: C.ink, cap: 'round' });
  return g;
}

/* ---------- Các ảnh ---------- */

/** Florence 1643: Torricelli nâng ống thủy ngân bên cửa sổ */
function torricelliStudy() {
  const s = new Container();
  s.addChild(flip(backdrop({ seed: 3 }), 'left'));
  const p = portraits.torricelli();
  p.position.set(880, 300);
  p.scale.set(1.45);
  s.addChild(p);
  const arm = new Graphics();
  shape(arm, [753, 349, 717, 381, 638, 288, 674, 256], 0x2c2a2a, 5);
  s.addChild(arm, table(440));
  const bas = basin(230);
  bas.position.set(640, 448);
  const tube = glassTube(376, 44, 300);
  tube.position.set(640, 456);
  s.addChild(bas, tube, hand(652, 268));
  // sách và lọ nhỏ trên bàn
  const props = new Graphics();
  shape(props, [300, 440, 450, 440, 450, 418, 300, 418], C.rust, 4);
  shape(props, [310, 418, 440, 418, 440, 398, 310, 398], C.tealDark, 4);
  props.circle(500, 420, 20).fill({ color: C.tealLight, alpha: 0.7 }).circle(500, 420, 20).stroke(INK(3));
  s.addChild(props, lightShaft('left'), frame());
  return s;
}

/** Sách cổ mở ra ở trang "Natura abhorret vacuum" */
function horrorVacui() {
  const s = new Container();
  s.addChild(flip(backdrop({ seed: 11, wall: 0x352619 }), 'left'));
  s.addChild(table(300), candle(170, 350), quillAndInk(1100, 440));

  const book = new Container();
  book.position.set(640, 370);
  book.rotation = -0.03;
  const bg = new Graphics();
  shape(bg, [-404, -138, 404, -146, 404, 178, -404, 186], C.rust, 5);
  shape(bg, [-388, -150, -6, -140, -6, 150, -388, 160], C.parchment, 4);
  shape(bg, [6, -140, 388, -150, 388, 160, 6, 150], C.parchment, 4);
  bg.poly([-64, -142, -6, -140, -6, 150, -64, 154]).fill(C.parchmentDark);
  bg.poly([6, -140, 64, -142, 64, 154, 6, 150]).fill(C.parchmentDark);
  bg.poly([-388, -150, -6, -140, -6, 150, -388, 160]).stroke(INK(4));
  bg.poly([6, -140, 388, -150, 388, 160, 6, 150]).stroke(INK(4));
  const rnd = lcg(5);
  for (let i = 0; i < 10; i++) {
    const y = -108 + i * 26;
    bg.rect(36, y, 250 + rnd() * 80, 4).fill({ color: C.ink, alpha: 0.7 });
  }
  bg.rect(36, -112, 22, 14).fill(C.rust);
  // hình vẽ ống úp ngược và dấu hỏi
  bg.rect(-206, 30, 28, 96).fill({ color: C.tealLight, alpha: 0.6 }).rect(-206, 30, 28, 96).stroke(INK(3));
  bg.rect(-206, 52, 28, 74).fill({ color: C.mercury });
  bg.moveTo(-252, 128).lineTo(-232, 146).lineTo(-152, 146).lineTo(-132, 128).stroke(INK(3));
  book.addChild(bg);
  const title = label('Natura abhorret vacuum', 36, C.ink, { fontStyle: 'italic', fontWeight: 'bold', wordWrap: true, wordWrapWidth: 300 });
  title.position.set(-196, -84);
  const gloss = label('“Tự nhiên ghét chân không”', 19, C.woodDark, { fontStyle: 'italic' });
  gloss.position.set(-196, -6);
  const q = label('?', 40, C.rust, { fontWeight: 'bold' });
  q.position.set(-130, 60);
  book.addChild(title, gloss, q);
  s.addChild(book, lightShaft('left'), frame());
  return s;
}

/** Oxford 1662: Boyle và ống chữ J, máy bơm chân không mờ phía sau */
function boyleLab() {
  const s = new Container();
  s.addChild(flip(backdrop({ seed: 21, pump: true, wall: 0x3a2a1c }), 'right'));
  const p = portraits.boyle();
  p.position.set(400, 300);
  p.scale.set(1.45);
  s.addChild(p, table(440));
  const j = bigJTube();
  j.position.set(790, 96);
  const r = ruler(300);
  r.position.set(930, 140);
  const pot = new Graphics();
  shape(pot, [640, 440, 720, 440, 710, 408, 650, 408], C.goldDark, 4);
  s.addChild(j, r, pot, lightShaft('right'), frame());
  return s;
}

/** Paris 1676: bản thảo của Mariotte */
function mariotteLetter() {
  const s = new Container();
  s.addChild(flip(backdrop({ seed: 33, wall: 0x332a22, sky: 0xe6d6a8 }), 'right'));
  s.addChild(table(290), candle(1090, 350), quillAndInk(150, 450));

  const sheet = new Container();
  sheet.position.set(640, 360);
  sheet.rotation = 0.04;
  const g = new Graphics();
  shape(g, [-300, -170, 296, -176, 304, 178, -296, 184], C.parchment, 5);
  g.poly([-296, 150, 304, 144, 304, 178, -296, 184]).fill(C.parchmentDark);
  const rnd = lcg(9);
  for (let i = 0; i < 7; i++) g.rect(-250, -40 + i * 26, 270 + rnd() * 80, 4).fill({ color: C.ink, alpha: 0.65 });
  // phác họa ống chữ J
  const jp = () => g.moveTo(190, -30).lineTo(190, 90).bezierCurveTo(190, 120, 240, 120, 240, 90).lineTo(240, -50);
  jp().stroke({ width: 14, color: C.ink, cap: 'round' });
  jp().stroke({ width: 8, color: C.parchment, cap: 'round' });
  g.moveTo(190, 20).lineTo(190, 90).bezierCurveTo(190, 120, 240, 120, 240, 90).lineTo(240, 40).stroke({ width: 6, color: C.tealDark });
  g.circle(-250, 128, 28).fill(C.rust).circle(-250, 128, 28).stroke(INK(4));
  sheet.addChild(g);
  const t1 = label("De la nature de l'air", 40, C.ink, { fontStyle: 'italic', fontWeight: 'bold' });
  t1.position.set(0, -118);
  const t2 = label('Paris · 1676', 22, C.woodDark, { fontStyle: 'italic' });
  t2.position.set(0, -72);
  const t3 = label('(nhiệt độ không đổi)', 16, C.woodDark, { fontStyle: 'italic' });
  t3.position.set(215, 140);
  const seal = label('M', 26, C.parchment, { fontWeight: 'bold' });
  seal.position.set(-250, 128);
  sheet.addChild(t1, t2, t3, seal);
  s.addChild(sheet, lightShaft('right'), frame());
  return s;
}

/** Một người đứng sau bàn, trong căn phòng có cửa sổ */
function labScene(who, x, seed, wall) {
  const s = new Container();
  s.addChild(flip(backdrop({ seed, wall }), 'left'));
  const p = portraits[who]();
  p.position.set(x, 300);
  p.scale.set(1.45);
  s.addChild(p, table(440));
  return s;
}

/** Paris 1702: bầu khí ngâm trong nồi nước, nối với ống thủy ngân */
function amontonsLab() {
  const s = labScene('amontons', 380, 41, 0x3b2d1f);
  const g = new Graphics();
  const path = () => g.moveTo(720, 380).lineTo(720, 250).lineTo(830, 250).lineTo(830, 420).lineTo(890, 420).lineTo(890, 120);
  path().stroke({ width: 26, color: C.ink, join: 'round' });
  path().stroke({ width: 16, color: C.tealLight, join: 'round' });
  g.moveTo(830, 390).lineTo(830, 420).lineTo(890, 420).lineTo(890, 180).stroke({ width: 14, color: C.mercury, join: 'round' });
  g.circle(720, 380, 52).fill({ color: C.tealLight, alpha: 0.6 }).circle(720, 380, 52).stroke(INK(5));
  shape(g, [640, 390, 800, 390, 782, 448, 658, 448], 0x8c5a36, 5);
  g.poly([760, 390, 800, 390, 782, 448, 752, 448]).fill(0x6a3f26);
  g.poly([640, 390, 800, 390, 782, 448, 658, 448]).stroke(INK(5));
  const r = ruler(300);
  r.position.set(910, 130);
  s.addChild(g, r, candle(1060, 440), lightShaft('left'), frame());
  return s;
}

/** Paris 1783: khí cầu hydro bay lên từ vườn Tuileries */
function balloonParis() {
  const s = new Container();
  const far = new Graphics();
  far.rect(-100, -100, W + 200, H + 200).fill(0x8fa79c).rect(-100, 330, W + 200, 500).fill(0xb9b594);
  for (const [x, y, r] of [[180, 140, 60], [260, 150, 80], [990, 110, 55], [1070, 125, 70]]) far.ellipse(x, y, r * 1.5, r * 0.6).fill({ color: C.white, alpha: 0.7 });
  for (let x = -60; x < W + 60; x += 120) {
    const top = 440 - ((x * 7) % 90 + 90) % 90;
    far.rect(x, top, 108, 300).fill(0x6c5a48).poly([x - 6, top, x + 54, top - 50, x + 114, top]).fill(0x41525a);
  }
  far.filters = [new BlurFilter({ strength: 5 })];
  const g = new Graphics();
  for (const x of [-90, -30, 30, 90]) g.moveTo(640 + x, 300).lineTo(640 + x * 0.45, 440).stroke(INK(3));
  g.ellipse(640, 210, 130, 145).fill(C.parchment);
  g.ellipse(640, 210, 88, 145).fill(C.rust).ellipse(640, 210, 44, 145).fill(C.parchment);
  g.ellipse(640, 210, 130, 145).stroke(INK(5));
  g.ellipse(640, 210, 88, 145).ellipse(640, 210, 44, 145).stroke(INK(2));
  shape(g, [595, 440, 685, 440, 668, 488, 612, 488], C.woodLight, 5);
  const crowd = new Graphics();
  for (let x = 20; x < W; x += 74) {
    const y = 640 + ((x * 13) % 40);
    crowd.circle(x, y, 26).fill(C.night).poly([x - 44, H, x - 24, y + 20, x + 24, y + 20, x + 44, H]).fill(C.night);
  }
  s.addChild(far, g, crowd, frame());
  return s;
}

/** Charles: các ống khí nằm ngang hở một đầu, chặn bằng giọt thủy ngân, ngâm chung một bể */
function charlesLab() {
  const s = labScene('charles', 340, 52, 0x362a22);
  const g = new Graphics();
  shape(g, [590, 250, 1070, 250, 1050, 446, 610, 446], C.tealDark, 5);
  for (let i = 0; i < 5; i++) {
    const y = 278 + i * 34;
    const glass = () => g.moveTo(1100, y - 9).lineTo(630, y - 9).lineTo(630, y + 9).lineTo(1100, y + 9); // đầu phải để hở
    glass().fill(C.tealLight);
    g.rect(636, y - 6, 260, 12).fill(C.parchment);
    g.rect(896, y - 7, 16, 14).fill(C.mercury);
    glass().stroke(INK(3));
  }
  s.addChild(g, lightShaft('left'), frame());
  return s;
}

/** Gay-Lussac: bình cầu có khóa ngâm trong nồi nước, cạnh đó là nhiệt kế */
function gaylussacLab() {
  const s = labScene('gaylussac', 390, 63, 0x33301f);
  const g = new Graphics();
  g.rect(748, 150, 24, 210).fill({ color: C.tealLight, alpha: 0.7 }).rect(748, 150, 24, 210).stroke(INK(4));
  g.roundRect(734, 180, 52, 18, 6).fill(C.gold).roundRect(734, 180, 52, 18, 6).stroke(INK(3));
  g.circle(760, 350, 72).fill({ color: C.tealLight, alpha: 0.6 }).circle(760, 350, 72).stroke(INK(5));
  shape(g, [660, 370, 860, 370, 838, 448, 682, 448], 0x8c5a36, 5);
  g.rect(900, 170, 18, 270).fill(C.white).rect(900, 170, 18, 270).stroke(INK(3));
  g.rect(906, 270, 6, 170).fill(C.rust).circle(909, 438, 14).fill(C.rust).circle(909, 438, 14).stroke(INK(3));
  for (let y = 190; y < 420; y += 18) g.moveTo(918, y).lineTo(930, y).stroke(INK(2));
  s.addChild(g, quillAndInk(1040, 440), lightShaft('left'), frame());
  return s;
}

/** Clapeyron ở Paris: tờ giấy vẽ đồ thị p–V với hai đường đẳng nhiệt */
function clapeyronStudy() {
  const s = labScene('clapeyron', 380, 83, 0x2d3a37);
  const g = new Graphics();
  shape(g, [740, 215, 1010, 205, 1022, 412, 752, 420], C.parchment, 5);
  g.moveTo(775, 250).lineTo(775, 388).lineTo(988, 384).stroke(INK(3));
  [[0.8, C.rust], [1.4, C.tealDark]].forEach(([k, color]) => {
    for (let v = 0.3; v <= 1.001; v += 0.05) {
      const x = 775 + 195 * v;
      const y = 384 - (k * 30) / v;
      if (v === 0.3) g.moveTo(x, y); else g.lineTo(x, y);
    }
    g.stroke({ width: 4, color, join: 'round' });
  });
  s.addChild(g, quillAndInk(1090, 440), lightShaft('left'), frame());
  return s;
}

/** Thomson ở Glasgow: nhiệt kế khí có bầu cầu, thước chia độ kéo dài và vạch đứt ở độ không */
function thomsonStudy() {
  const s = labScene('thomson', 380, 91, 0x2e3340);
  const g = new Graphics();
  g.rect(780, 120, 20, 200).fill({ color: C.tealLight, alpha: 0.7 }).rect(780, 120, 20, 200).stroke(INK(4));
  g.circle(790, 372, 56).fill({ color: C.tealLight, alpha: 0.6 }).circle(790, 372, 56).stroke(INK(5));
  g.rect(783, 230, 14, 90).fill(C.mercury);
  const r = ruler(310);
  r.position.set(860, 125);
  for (let x = 850; x < 1010; x += 18) g.moveTo(x, 412).lineTo(x + 9, 412).stroke({ width: 3, color: C.rust });
  s.addChild(g, r, candle(1090, 440), lightShaft('left'), frame());
  return s;
}

/** Clausius ở Berlin: bảng số liệu trên giấy và một xi-lanh đồng nhỏ có pít-tông */
function clausiusStudy() {
  const s = labScene('clausius', 390, 97, 0x3a2e2a);
  const g = new Graphics();
  shape(g, [730, 200, 965, 200, 965, 405, 730, 405], C.parchment, 5);
  for (let y = 240; y < 400; y += 32) g.moveTo(730, y).lineTo(965, y).stroke(INK(2));
  for (const x of [790, 850, 910]) g.moveTo(x, 200).lineTo(x, 405).stroke(INK(2));
  shape(g, [1010, 300, 1100, 300, 1100, 440, 1010, 440], 0x8a6a3a, 5);
  g.rect(1040, 250, 20, 60).fill(C.mercury).rect(1040, 250, 20, 60).stroke(INK(3));
  g.roundRect(1020, 238, 60, 16, 4).fill(C.mercury).roundRect(1020, 238, 60, 16, 4).stroke(INK(3));
  s.addChild(g, quillAndInk(1180, 440), lightShaft('left'), frame());
  return s;
}

export const illustrations = {
  'clapeyron-study': clapeyronStudy,
  'thomson-study': thomsonStudy,
  'clausius-study': clausiusStudy,
  'amontons-lab': amontonsLab,
  'balloon-paris': balloonParis,
  'charles-lab': charlesLab,
  'gaylussac-lab': gaylussacLab,
  'horror-vacui': horrorVacui,
  'torricelli-study': torricelliStudy,
  'boyle-lab': boyleLab,
  'mariotte-letter': mariotteLetter,
};