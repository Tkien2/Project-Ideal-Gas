import { Container, Graphics } from 'pixi.js';
import { C, INK } from '../art/theme.js';
import { shape, shade, label } from '../art/draw.js';
import { W, H } from '../core/layout.js';
import { createButton } from '../ui/Button.js';
import { createChapterScene } from './ChapterScene.js';
import { chapters, loadChapter } from '../chapters/index.js';

// Màn hình chờ. Không cần sửa
/** Hốc vòm phía sau mỗi nhà khoa học */
function drawArch(cx) {
  const g = new Graphics();
  const arch = (r, bottom) => {
    const top = 355;
    g.moveTo(cx - r, bottom)
      .lineTo(cx - r, top)
      .arc(cx, top, r, Math.PI, Math.PI * 2)
      .lineTo(cx + r, bottom)
      .closePath();
  };
  arch(168, 590); g.fill(C.goldDark);
  arch(168, 590); g.stroke(INK(5));
  arch(150, 590); g.fill(C.teal);
  arch(150, 590); g.stroke(INK(4));
  // Bóng đổ sắc cạnh bên phải hốc
  shade(g, [cx + 60, 218, cx + 118, 262, cx + 148, 340, cx + 148, 588, cx + 92, 588, cx + 92, 330], C.tealDark);
  return g;
}

/* ---------- Đạo cụ ---------- */

/** Ống chữ J của Boyle */
function drawJTube() {
  const g = new Graphics();
  const tube = () => g.moveTo(0, 0).lineTo(0, 150).bezierCurveTo(0, 190, 46, 190, 46, 150).lineTo(46, 80);
  tube(); g.stroke({ width: 20, color: C.ink, cap: 'round' });
  tube(); g.stroke({ width: 12, color: C.tealLight, cap: 'round' });
  g.moveTo(0, 105).lineTo(0, 150).bezierCurveTo(0, 190, 46, 190, 46, 150).lineTo(46, 128)
    .stroke({ width: 10, color: C.parchmentDark }); // cột thủy ngân
  for (let y = 15; y <= 140; y += 18) g.moveTo(-18, y).lineTo(-10, y).stroke(INK(2));
  return g;
}

/** Khinh khí cầu hydro của Charles */
function drawBalloon() {
  const g = new Graphics();
  for (const x of [-30, -10, 10, 30]) g.moveTo(x, 30).lineTo(x * 0.4, 78).stroke(INK(2));
  g.ellipse(0, 0, 42, 48).fill(C.parchment);
  g.ellipse(0, 0, 18, 48).fill(C.rust);
  g.ellipse(0, 0, 42, 48).stroke(INK(4));
  g.ellipse(0, 0, 18, 48).stroke(INK(2));
  shape(g, [-16, 76, 16, 76, 11, 94, -11, 94], C.wood, 3);
  return g;
}

/** Đồ thị P-V của Clapeyron */
function drawPVChart() {
  const g = new Graphics();
  shape(g, [-48, -52, 50, -48, 46, 54, -52, 50], C.parchment, 4);
  g.moveTo(-32, -34).lineTo(-32, 32).lineTo(34, 32).stroke(INK(3));
  g.moveTo(-24, -28).bezierCurveTo(-20, 6, -4, 20, 30, 23).stroke({ width: 3, color: C.rust });
  g.moveTo(-14, -34).bezierCurveTo(-8, -6, 6, 6, 32, 10).stroke({ width: 3, color: C.teal });
  const c = new Container();
  c.addChild(g);
  const p = label('P', 15, C.ink); p.position.set(-41, -30);
  const v = label('V', 15, C.ink); v.position.set(34, 42);
  c.addChild(p, v);
  return c;
}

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
function drawBoyle() {
  const g = new Graphics();
  const hair = 0x7a4f2b;
  const curls = [
    [-40, -118, 30], [0, -134, 32], [40, -118, 30],
    [-56, -86, 28], [56, -86, 28], [-60, -48, 29], [60, -48, 29],
    [-64, -10, 30], [64, -10, 30], [-58, 28, 28], [58, 28, 28],
  ];
  for (const [x, y, r] of curls) g.circle(x, y, r).fill(hair).circle(x, y, r).stroke(INK(4));
  drawCoat(g, C.woodDark, 0x321e10);
  drawHead(g);
  // lọn tóc trước trán
  shape(g, [-48, -92, -46, -126, -20, -146, 2, -138, 24, -146, 48, -124, 48, -94, 32, -116, 4, -120, -4, -130, -14, -116, -34, -112], hair);
  for (const [x, y] of [[-62, -48], [62, -48], [-64, -10], [64, -10], [-56, 28], [56, 28]]) {
    g.moveTo(x + 11, y).arc(x, y, 11, 0, Math.PI * 1.5).stroke({ width: 3, color: C.woodDark });
  }
  // khăn jabot
  shape(g, [-28, 0, 0, 12, 28, 0, 32, 62, 12, 54, 0, 72, -12, 54, -32, 62], C.white);
  shade(g, [3, 15, 25, 5, 28, 54, 12, 49, 3, 62], C.whiteShade);
  return g;
}

/** Jacques Charles: tóc phấn cuộn hai bên, áo teal cổ cao thế kỷ 18 */
function drawCharles() {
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
function drawClapeyron() {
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

/* ---------- Mặt bàn, bảng tên, tiêu đề, nút ---------- */

function drawDesk() {
  const g = new Graphics();
  g.rect(-1200, 560, W + 2400, 900).fill(C.wood);
  g.rect(-1200, 560, W + 2400, 18).fill(C.woodLight);
  g.rect(-1200, 596, W + 2400, 900).fill(C.woodDark);
  for (const y of [560, 596]) g.moveTo(-1200, y).lineTo(W + 1200, y).stroke(INK(5));
  for (let i = 0; i < 26; i++) {
    const x = (i * 211) % W;
    const y = 616 + ((i * 47) % 90);
    g.moveTo(x, y).bezierCurveTo(x + 30, y - 4, x + 70, y + 5, x + 110, y)
      .stroke({ width: 2, color: C.ink, alpha: 0.4 });
  }
  return g;
}

function nameplate(cx, name, note) {
  const c = new Container();
  const g = new Graphics();
  shape(g, [-132, -28, 132, -28, 142, 0, 132, 28, -132, 28, -142, 0], C.parchment, 4);
  shade(g, [-130, 14, 138, 6, 130, 25, -130, 25], C.parchmentDark);
  const t = label(name, 20, C.ink, { fontWeight: 'bold' }); t.y = -9;
  const s = label(note, 17, C.woodDark, { fontStyle: 'italic' }); s.y = 13;
  c.addChild(g, t, s);
  c.position.set(cx, 566);
  return c;
}

function drawTitle() {
  const c = new Container();
  const g = new Graphics();
  // cuộn giấy da
  for (const s of [-1, 1]) {
    shape(g, [s * 410, -66, s * 468, -50, s * 440, 0, s * 468, 62, s * 410, 74], C.goldDark, 4);
  }
  shape(g, [-428, -82, -140, -88, 160, -82, 428, -86, 422, 86, 150, 82, -160, 88, -428, 82], C.parchment, 5);
  shade(g, [-424, 58, -160, 66, 150, 60, 420, 65, 420, 83, 150, 79, -160, 85, -424, 79], C.parchmentDark);
  g.rect(-406, -68, 812, 134).stroke({ width: 2, color: C.goldDark });

  const main = label('KHÍ LÝ TƯỞNG', 78, C.woodDark, {
    fontWeight: 'bold',
    letterSpacing: 4,
    stroke: { color: C.ink, width: 5, join: 'round' },
    dropShadow: { color: C.gold, distance: 5, angle: Math.PI / 4, blur: 0, alpha: 1 },
  });
  main.y = -18;
  const sub = label('— Hành Trình 200 Năm —', 30, C.tealDark, { fontStyle: 'italic', fontWeight: 'bold' });
  sub.y = 45;
  c.addChild(g, main, sub);
  c.position.set(W / 2, 108);
  return c;
}

export function createStartScene(game) {
  const scene = new Container();

  const people = [
    { x: 250, draw: drawBoyle, name: 'ROBERT BOYLE', note: '1662 · pV = hằng số' },
    { x: 640, draw: drawCharles, name: 'JACQUES CHARLES', note: '1787 · V / T = hằng số' },
    { x: 1030, draw: drawClapeyron, name: 'ÉMILE CLAPEYRON', note: '1834 · pV = R(267 + t)' },
  ];
  for (const p of people) scene.addChild(drawArch(p.x));

  const jTube = drawJTube(); jTube.position.set(118, 272); jTube.scale.set(0.75);
  const balloon = drawBalloon(); balloon.position.set(745, 300); balloon.scale.set(0.85);
  const chart = drawPVChart(); chart.position.set(1138, 335); chart.rotation = 0.07;
  scene.addChild(jTube, balloon, chart);

  for (const p of people) {
    const portrait = p.draw();
    portrait.position.set(p.x, 400);
    scene.addChild(portrait);
  }

  scene.addChild(drawDesk());
  for (const p of people) scene.addChild(nameplate(p.x, p.name, p.note));

  // Bụi bay trong ánh sáng
  const motes = Array.from({ length: 45 }, () => {
    const m = new Graphics().circle(0, 0, 1 + Math.random() * 2).fill(C.goldLight);
    m.position.set(Math.random() * W, Math.random() * H);
    m.speed = 0.1 + Math.random() * 0.3;
    m.phase = Math.random() * Math.PI * 2;
    scene.addChild(m);
    return m;
  });

  scene.addChild(drawTitle());

  let loading = false;
  const start = async () => {
    if (loading) return;
    loading = true;
    const next = chapters.find((c) => !game.state.done.includes(c.id)) ?? chapters[0];
    const chapter = await loadChapter(next.id);
    game.goTo(createChapterScene, chapter);
  };
  const button = createButton('BẮT ĐẦU', start, { width: 300, height: 70, fontSize: 30 });
  button.position.set(W / 2, 655);
  scene.addChild(button);

  const onKey = (e) => { if (e.key === 'Enter' || e.key === ' ') start(); };
  window.addEventListener('keydown', onKey);

  let time = 0;
  const update = (ticker) => {
    const dt = ticker.deltaTime;
    time += dt / 60;
    balloon.y = 300 + Math.sin(time * 1.2) * 8;
    for (const m of motes) {
      m.y -= m.speed * dt;
      m.x += Math.sin(time + m.phase) * 0.15 * dt;
      m.alpha = 0.2 + 0.25 * (1 + Math.sin(time * 2 + m.phase));
      if (m.y < -10) m.y = H + 10;
    }
  };
  game.ticker.add(update);

  return {
    view: scene,
    notebook: false,
    destroy() {
      game.ticker.remove(update);
      window.removeEventListener('keydown', onKey);
    },
  };
}
