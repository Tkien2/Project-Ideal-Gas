import { Container, Graphics } from 'pixi.js';
import { C, INK } from '../../../art/theme.js';
import { label, createPanel } from '../../../art/draw.js';
import { createButton } from '../../../ui/Button.js';
import { tween, ease } from '../../../core/tween.js';
import { createExtrapolation } from '../../../lab/Extrapolation.js';
import { BATHS } from './model.js';

const WATER = { ice: 0x8fb4b8, warm: 0x6f9b8f, boil: 0x4f827c };
const PX = 4.6; // px cho mỗi inch thủy ngân
const BASE = 620; // mức 0 của cột thủy ngân

export function createExperiment({ ticker, complete }) {
  const view = new Container();
  const lab = new Container();
  view.addChild(lab);

  const g = new Graphics();
  const s = { p: BATHS[0].p, bath: BATHS[0], clock: 0 };
  const draw = () => {
    g.clear();
    // chậu nước
    g.poly([90, 450, 370, 450, 345, 640, 115, 640]).fill(WATER[s.bath.id]);
    g.poly([90, 420, 370, 420, 345, 640, 115, 640]).stroke(INK(5));
    // bầu khí và ống
    const path = () => g.moveTo(230, 500).lineTo(230, 230).lineTo(440, 230).lineTo(440, BASE).lineTo(520, BASE).lineTo(520, 180);
    path().stroke({ width: 30, color: C.ink, join: 'round' });
    path().stroke({ width: 20, color: C.tealLight, join: 'round' });
    g.circle(230, 535, 68).fill({ color: C.parchment, alpha: 0.75 }).circle(230, 535, 68).stroke(INK(5));
    g.moveTo(195, 500).quadraticCurveTo(180, 530, 195, 565).stroke({ width: 4, color: C.white, alpha: 0.6 });
    if (s.bath.id === 'ice') {
      for (const [x, y] of [[112, 455], [128, 560], [305, 458], [312, 540]]) {
        g.roundRect(x, y, 30, 24, 5).fill(C.white).roundRect(x, y, 30, 24, 5).stroke(INK(2));
      }
    }
    if (s.bath.id === 'boil') {
      for (let i = 0; i < 9; i++) g.circle(125 + i * 27, 625 - ((s.clock * 70 + i * 47) % 160), 4 + (i % 3)).stroke({ width: 2, color: C.white });
    }
    const top = BASE - s.p * PX;
    g.moveTo(440, BASE - 30).lineTo(440, BASE).lineTo(520, BASE).lineTo(520, top).stroke({ width: 18, color: C.mercury, join: 'round' });
    // thước
    g.rect(548, BASE - 90 * PX, 24, 90 * PX).fill(C.parchment).rect(548, BASE - 90 * PX, 24, 90 * PX).stroke(INK(3));
    for (let v = 0; v <= 90; v += 5) g.moveTo(548, BASE - v * PX).lineTo(548 + (v % 10 ? 8 : 15), BASE - v * PX).stroke(INK(2));
    g.moveTo(528, top).lineTo(548, top).stroke({ width: 3, color: C.rust });
  };
  lab.addChild(g);
  for (let v = 10; v <= 90; v += 10) {
    const n = label(String(v), 14, C.parchment, {}, 0);
    n.position.set(578, BASE - v * PX - 10);
    lab.addChild(n);
  }
  const air = label('không khí', 18, C.ink, { fontStyle: 'italic' });
  air.position.set(230, 535);
  lab.addChild(air);

  const info = createPanel(560, 190);
  info.position.set(660, 110);
  const readout = label('Chọn một chậu nước', 21, C.tealDark, { fontWeight: 'bold' }, 0);
  readout.position.set(24, 18);
  const rows = label('', 19, C.ink, { align: 'left', lineHeight: 32 }, 0);
  rows.position.set(24, 66);
  info.addChild(readout, rows);
  lab.addChild(info);

  const done = new Set();
  const buttons = BATHS.map((b, i) => {
    const btn = createButton(b.name, () => choose(b), { width: 170, fontSize: 20 });
    btn.position.set(755 + i * 190, 360);
    lab.addChild(btn);
    return btn;
  });
  const record = createButton('Ghi số đo', () => {
    done.add(s.bath.id);
    record.setEnabled(false);
    rows.text = BATHS.filter((b) => done.has(b.id))
      .map((b) => `${b.name} (${b.t} °C):  ${String(b.p).replace('.', ',')} inch Hg`).join('\n');
    if (done.size === BATHS.length) plot.setEnabled(true);
  }, { width: 220, fontSize: 20 });
  record.position.set(810, 450);
  const plot = createButton('Vẽ đồ thị p – t', () => {
    lab.visible = false;
    view.addChild(createExtrapolation({
      ticker, yLabel: 'p (inch Hg)', yMax: 90, onSolved: complete,
      points: BATHS.map((b) => ({ t: b.t, y: b.p })),
    }));
  }, { width: 250, fontSize: 20 });
  plot.position.set(1070, 450);
  record.setEnabled(false);
  plot.setEnabled(false);
  lab.addChild(record, plot);
  const note = label('Số đo ở nước đá và nước sôi là của Amontons; điểm nước ấm được thêm cho trò chơi. Độ °C là quy đổi ngày nay.', 16, C.parchmentDark, { align: 'left', wordWrap: true, wordWrapWidth: 540 }, 0);
  note.position.set(665, 520);
  lab.addChild(note);

  function choose(b) {
    s.bath = b;
    const from = s.p;
    buttons.forEach((x) => x.setEnabled(false));
    record.setEnabled(false);
    readout.text = 'Cột thủy ngân đang dịch chuyển…';
    tween(ticker, {
      duration: 1.6, ease: ease.inOut, owner: view,
      update: (e) => { s.p = from + (b.p - from) * e; },
      done: () => {
        buttons.forEach((x) => x.setEnabled(true));
        readout.text = `${b.name}: cột thủy ngân đã đứng yên`;
        record.setEnabled(!done.has(b.id));
      },
    });
  }

  const tick = (tk) => { s.clock += tk.deltaTime / 60; if (lab.visible) draw(); };
  ticker.add(tick);
  draw();
  return { view, destroy: () => ticker.remove(tick) };
}
