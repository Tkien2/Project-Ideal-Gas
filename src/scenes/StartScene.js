import { Container, Graphics } from 'pixi.js';
import { C, INK } from '../art/theme.js';
import { shape, shade, label } from '../art/draw.js';
import { W, H } from '../core/layout.js';
import { createButton } from '../ui/Button.js';
import { drawBoyle, drawCharles, drawClapeyron } from '../art/portraits.js';
import { createChapterScene } from './ChapterScene.js';
import { chapters, loadChapter } from '../chapters/index.js';
import { createIntroScene } from './IntroScene.js';
import { createCreditScene } from './CreditScene.js';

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
    { x: 250, draw: drawBoyle, name: 'ROBERT BOYLE', note: '' },
    { x: 640, draw: drawCharles, name: 'JACQUES CHARLES', note: '' },
    { x: 1030, draw: drawClapeyron, name: 'ÉMILE CLAPEYRON', note: '' },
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
    const checkpoint = game.state.checkpoint;
    const next = checkpoint
      ? chapters.find((c) => c.id === checkpoint.chapterId) ?? chapters.find((c) => !game.state.done.includes(c.id)) ?? chapters[0]
      : chapters.find((c) => !game.state.done.includes(c.id)) ?? chapters[0];
    const chapter = await loadChapter(next.id);
    game.goTo(createChapterScene, chapter);
  };
  const button = createButton(game.state.checkpoint ? 'TIẾP TỤC' : 'BẮT ĐẦU', start, { width: 300, height: 70, fontSize: 30 });
  button.position.set(W / 2, 655);
  scene.addChild(button);

  const credit = createButton('Credit', () => game.goTo(createCreditScene), { width: 160, height: 50, fontSize: 22 });
  credit.position.set(W - 120, 655);
  scene.addChild(credit);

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