import { Container, Graphics } from 'pixi.js';
import { C, INK } from '../../../art/theme.js';
import { label, createPanel } from '../../../art/draw.js';
import { createButton } from '../../../ui/Button.js';
import { createSlider } from '../../../lab/Slider.js';
import { wait } from '../../../core/tween.js';
import { TEMPS, volume, ratios, spread, TOLERANCE, V0, ALPHA, vn } from './model.js';

const OX = 110; // gốc đồ thị
const OY = 590;
const GW = 540;
const GH = 380;
const XMAX = 420;
const YMAX = 160;
const sx = (T) => OX + (T / XMAX) * GW;
const sy = (V) => OY - (V / YMAX) * GH;

export function createExperiment({ ticker, complete }) {
  const view = new Container();
  const g = new Graphics();
  view.addChild(g);

  // nhãn trục
  for (let T = 0; T <= 400; T += 100) {
    const l = label(String(T), 16, C.parchment);
    l.position.set(sx(T), OY + 18);
    view.addChild(l);
  }
  for (let V = 0; V <= 160; V += 40) {
    const l = label(String(V), 16, C.parchment);
    l.position.set(OX - 22, sy(V));
    view.addChild(l);
  }
  const xl = label('T′ = t + a (độ)', 18, C.goldLight);
  xl.position.set(OX + GW / 2, OY + 48);
  const yl = label('V (phần thể tích)', 18, C.goldLight, {}, 0);
  yl.position.set(OX - 40, OY - GH - 34);
  const tags = TEMPS.map((t) => {
    const l = label(`${t} °C`, 16, C.goldLight);
    view.addChild(l);
    return l;
  });
  view.addChild(xl, yl);

  let a = 0;
  const readRows = [];
  const panel = createPanel(520, 130);
  panel.position.set(720, 225);
  TEMPS.forEach((_, i) => {
    const l = label('', 19, C.ink, { align: 'left' }, 0);
    l.position.set(20, 16 + i * 36);
    panel.addChild(l);
    readRows.push(l);
  });

  const draw = () => {
    g.clear();
    g.moveTo(OX, OY - GH - 10).lineTo(OX, OY).lineTo(OX + GW + 10, OY).stroke(INK(4));
    for (let T = 100; T <= 400; T += 100) g.moveTo(sx(T), OY).lineTo(sx(T), OY + 8).stroke(INK(3));
    for (let V = 40; V <= 160; V += 40) g.moveTo(OX, sy(V)).lineTo(OX - 8, sy(V)).stroke(INK(3));
    // đường thẳng qua ba điểm, vẽ phần nằm trong khung
    const at = (T) => V0 * (1 + ALPHA * (T - a));
    let pen = false;
    for (let T = 0; T <= XMAX; T += 2) {
      const V = at(T);
      if (V < 0 || V > YMAX) { pen = false; continue; }
      if (!pen) { g.moveTo(sx(T), sy(V)); pen = true; } else g.lineTo(sx(T), sy(V));
    }
    g.stroke({ width: 3, color: C.goldLight });
    TEMPS.forEach((t, i) => {
      const x = sx(t + a);
      const y = sy(volume(t));
      g.circle(x, y, 8).fill(C.rust).circle(x, y, 8).stroke(INK(3));
      tags[i].position.set(x, y - 22);
    });
    const r = ratios(a);
    TEMPS.forEach((t, i) => {
      readRows[i].text = `t = ${String(t).padStart(3, ' ')} °C   T′ = ${t + a}   V / T′ = ${r[i] === null ? '–' : vn(r[i], 4)}`;
    });
  };

  const slider = createSlider({ max: 300, step: 1, width: 480, text: 'Dời gốc xuống', unit: 'độ dưới 0 °C', onChange: (v) => { a = v; draw(); } });
  slider.view.position.set(720, 130);

  const msg = label('Ba điểm đo của Regnault được vẽ theo nhiệt độ mới T′ = t + a. Kéo thanh để dời gốc, rồi quan sát ba tỉ số V / T′.', 19, C.parchment,
    { align: 'left', wordWrap: true, wordWrapWidth: 520, lineHeight: 28 }, 0);
  msg.position.set(720, 385);

  const pick = createButton('Chọn gốc này', async () => {
    if (spread(a) > TOLERANCE) {
      msg.text = 'Ba tỉ số V / T′ còn lệch nhau, nên V chưa tỉ lệ với T′. Hãy dời tiếp.';
      return;
    }
    pick.setEnabled(false);
    slider.setEnabled(false);
    msg.text = `Ba tỉ số gần như bằng nhau: V tỉ lệ với T′. Gốc nằm ở khoảng −${a} °C, đúng điểm mà đường thẳng trong đồ thị đi qua V = 0.`;
    await wait(ticker, 3.5, view);
    complete();
  }, { width: 260, fontSize: 21 });
  pick.position.set(980, 520);

  view.addChild(panel, slider.view, msg, pick);
  draw();
  return { view };
}
