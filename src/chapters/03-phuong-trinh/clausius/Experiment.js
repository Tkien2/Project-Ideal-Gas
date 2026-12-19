import { Container, Graphics } from 'pixi.js';
import { C, INK } from '../../../art/theme.js';
import { label } from '../../../art/draw.js';
import { createButton } from '../../../ui/Button.js';
import { createSlider } from '../../../lab/Slider.js';
import { createDataTable } from '../../../lab/DataTable.js';
import { createChecklist } from '../../../lab/Checklist.js';
import { wait } from '../../../core/tween.js';
import { GASES, specificVolume, R, vnSig } from './model.js';

const X = 90;
const W = 170;
const BASE = 470;

export function createExperiment({ ticker, complete }) {
  const view = new Container();
  const g = new Graphics();
  view.addChild(g);

  let gas = GASES[0];
  let t = 0;
  const readout = label('', 21, C.goldLight);
  readout.position.set(X + W / 2, BASE + 40);
  const draw = () => {
    g.clear();
    const v = specificVolume(gas, t);
    // chiều cao theo thang loga để cả khí nhẹ lẫn khí nặng đều vừa khung
    const h = 40 + 130 * Math.log10(v / 0.4);
    g.rect(X, BASE - h, W, h).fill({ color: gas.color, alpha: 0.9 });
    g.roundRect(X, BASE - h - 18, W, 18, 4).fill(C.mercury).roundRect(X, BASE - h - 18, W, 18, 4).stroke(INK(4));
    g.moveTo(X, BASE - 270).lineTo(X, BASE).lineTo(X + W, BASE).lineTo(X + W, BASE - 270).stroke(INK(5));
    readout.text = `v = ${vnSig(v)} m³/kg`;
  };

  const rows = {};
  const table = createDataTable({ columns: ['Khí', 't (°C)', 'v (m³/kg)', 'R = pv / (273 + t)'], width: 600, maxRows: 6 });
  table.view.position.set(630, 100);
  const list = createChecklist(GASES.map((x) => ({ id: x.id, text: `${x.name}: ghi ở 2 nhiệt độ khác nhau` })), { width: 600 });
  list.view.position.set(630, 355);
  const msg = label('Mỗi khí ở 1 atm. Chọn khí và nhiệt độ rồi ghi số liệu. Ghi mỗi khí ở hai nhiệt độ khác nhau.', 19, C.parchment,
    { align: 'left', wordWrap: true, wordWrapWidth: 600, lineHeight: 28 }, 0);
  msg.position.set(630, 535);

  const buttons = GASES.map((x, i) => {
    const b = createButton(x.name, () => { gas = x; draw(); buttons.forEach((o) => o.setEnabled(o !== b)); }, { width: 260, height: 48, fontSize: 20 });
    b.position.set(480, 150 + i * 62);
    return b;
  });
  buttons[0].setEnabled(false);
  const slider = createSlider({ max: 100, step: 1, width: 340, text: 'Nhiệt độ', unit: '°C', onChange: (v) => { t = v; draw(); } });
  slider.view.position.set(60, 580);
  const record = createButton('Ghi số liệu', () => {
    const seen = (rows[gas.id] ??= new Set());
    if (seen.has(t)) { msg.text = 'Khí này đã ghi ở nhiệt độ ấy. Hãy đổi nhiệt độ.'; return; }
    seen.add(t);
    table.addRow([gas.name, t, vnSig(specificVolume(gas, t)), Math.round(R(gas, t))]);
    if (seen.size >= 2) list.check(gas.id);
    msg.text = 'Đã ghi.';
    if (list.allDone) ask();
  }, { width: 220, height: 50, fontSize: 21 });
  record.position.set(530, 640);

  const question = new Container();
  question.visible = false;
  const ask = () => {
    list.view.visible = false;
    record.setEnabled(false);
    msg.text = 'Mỗi khí cho một giá trị R không đổi theo nhiệt độ, nhưng khác khí này sang khí kia. Vậy R là gì?';
    msg.position.set(630, 355);
    question.visible = true;
  };
  [
    ['Một hằng số chung cho mọi khí', 'Hãy so cột cuối giữa không khí, hydro và carbon dioxide: chúng có bằng nhau không?'],
    ['Hằng số riêng của mỗi khí', null],
    ['Một đại lượng tăng theo nhiệt độ', 'Với mỗi khí, cột cuối gần như đứng yên khi t đổi. Hãy xem lại bảng.'],
  ].forEach(([text, wrong], i) => {
    const b = createButton(text, async () => {
      if (wrong) { msg.text = wrong; return; }
      question.children.forEach((c) => c.setEnabled(false));
      msg.text = 'Đúng: R là hằng số riêng của từng khí, còn 273 là chung cho mọi khí. Khi tính theo mol (về sau), R mới trở thành hằng số chung.';
      await wait(ticker, 3.5, view);
      complete();
    }, { width: 460, height: 52, fontSize: 20 });
    b.position.set(930, 470 + i * 64);
    question.addChild(b);
  });

  view.addChild(table.view, list.view, msg, ...buttons, slider.view, record, readout, question);
  draw();
  return { view };
}
