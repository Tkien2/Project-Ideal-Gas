import { Container, Graphics } from 'pixi.js';
import { C, INK } from '../../../art/theme.js';
import { label } from '../../../art/draw.js';
import { createButton } from '../../../ui/Button.js';
import { createSlider } from '../../../lab/Slider.js';
import { createDataTable } from '../../../lab/DataTable.js';
import { wait } from '../../../core/tween.js';
import { A, R, volume, ratio, vn } from './model.js';

const X = 90; // mép trái xi-lanh
const W = 190;
const BASE = 590; // đáy xi-lanh
const PX = 2.1; // px cho mỗi phần thể tích
const TOP = BASE - 300;

const mix = (a, b, k) => {
  const ch = (c, s) => (c >> s) & 255;
  return [16, 8, 0].reduce((out, s) => out | (Math.round(ch(a, s) + (ch(b, s) - ch(a, s)) * k) << s), 0);
};

export function createExperiment({ ticker, complete }) {
  const view = new Container();
  const g = new Graphics();
  view.addChild(g);

  let t = 0;
  let p = 1;
  const draw = () => {
    g.clear();
    const v = volume(p, t);
    const topGas = BASE - v * PX;
    // bếp đun: nóng dần theo nhiệt độ
    g.rect(X - 14, BASE + 4, W + 28, 16).fill(mix(0x4a2e19, 0xd9772b, t / 100)).rect(X - 14, BASE + 4, W + 28, 16).stroke(INK(4));
    // khí
    g.rect(X, topGas, W, v * PX).fill({ color: mix(C.tealLight, C.goldLight, t / 100), alpha: 0.9 });
    // pít-tông và quả cân (mỗi quả ứng với 1 atm)
    g.roundRect(X, topGas - 18, W, 18, 4).fill(C.mercury).roundRect(X, topGas - 18, W, 18, 4).stroke(INK(4));
    for (let i = 0; i < p; i++) {
      const y = topGas - 18 - (i + 1) * 24;
      g.roundRect(X + 40, y, W - 80, 22, 4).fill(C.goldDark).roundRect(X + 40, y, W - 80, 22, 4).stroke(INK(3));
    }
    g.moveTo(X, TOP - 30).lineTo(X, BASE).lineTo(X + W, BASE).lineTo(X + W, TOP - 30).stroke(INK(5));
    readout.text = `V = ${vn(v, 1)} phần`;
  };
  const readout = label('', 22, C.goldLight);
  readout.position.set(X + W / 2, BASE + 52);
  view.addChild(readout);

  const rows = new Set();
  const temps = new Set();
  const pressures = new Set();
  const table = createDataTable({ columns: ['t (°C)', 'p (atm)', 'V (phần)', 'pV / t', 'pV / (267 + t)'], width: 560, maxRows: 6 });
  table.view.position.set(670, 100);

  const msg = label('Khí bị nhốt dưới pít-tông, mỗi quả cân ứng với 1 atm. Ở 0 °C và 1 atm, khí chiếm 100 phần thể tích. Cần ít nhất 5 phép đo, gồm 3 nhiệt độ và 2 áp suất khác nhau.', 19, C.parchment,
    { align: 'left', wordWrap: true, wordWrapWidth: 560, lineHeight: 28 }, 0);
  msg.position.set(670, 345);

  const tSlider = createSlider({ max: 100, step: 1, width: 280, text: 'Nhiệt độ', unit: '°C', onChange: (v) => { t = v; draw(); } });
  tSlider.view.position.set(350, 190);
  const pSlider = createSlider({ min: 1, max: 4, step: 1, width: 280, text: 'Áp suất', unit: 'atm', onChange: (v) => { p = v; draw(); } });
  pSlider.view.position.set(350, 300);

  const record = createButton('Ghi số liệu', () => {
    const key = `${t}/${p}`;
    if (rows.has(key)) { msg.text = 'Cặp (t, p) này đã ghi. Hãy thử một cặp khác.'; return; }
    rows.add(key); temps.add(t); pressures.add(p);
    const v = Math.round(volume(p, t) * 10) / 10; // thước đọc đến 0,1 phần
    table.addRow([t, p, vn(v, 1), t === 0 ? '–' : vn((p * v) / t, 2), vn((p * v) / (A + t), 3)]);
    if (rows.size >= 5 && temps.size >= 3 && pressures.size >= 2) {
      msg.text = 'Cột nào gần như không đổi khi t và p thay đổi? Vậy với lượng khí này, pV bằng gì?';
      question.visible = true;
      record.setEnabled(false);
    } else {
      msg.text = `Đã ghi ${rows.size} phép đo. Hãy đổi cả nhiệt độ lẫn áp suất.`;
    }
  }, { width: 240, fontSize: 21 });
  record.position.set(490, 400);

  const question = new Container();
  question.visible = false;
  [
    ['pV = R · t', 'Cột pV / t đổi theo t (và vô nghĩa ở 0 °C). Hãy tìm cột đứng yên.'],
    ['pV = R (267 + t)', null],
    ['pV = R (267 − t)', 'Nhiệt độ tăng thì pV tăng chứ không giảm. Hãy xem lại bảng.'],
  ].forEach(([text, wrong], i) => {
    const b = createButton(text, async () => {
      if (wrong) { msg.text = wrong; return; }
      question.children.forEach((c) => c.setEnabled(false));
      msg.text = `Cột cuối đứng yên, khoảng ${vn(R, 3)}: đó chính là R = p₀V₀/267 (atm · phần/°C). Mọi sai khác nhỏ chỉ do làm tròn số đọc.`;
      await wait(ticker, 3.5, view);
      complete();
    }, { width: 340, height: 52, fontSize: 21 });
    b.position.set(950, 490 + i * 66);
    question.addChild(b);
  });

  view.addChild(table.view, msg, tSlider.view, pSlider.view, record, question);
  draw();
  return { view };
}
