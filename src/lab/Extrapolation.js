import { Container, Graphics, Circle } from 'pixi.js';
import { C, INK } from '../art/theme.js';
import { createPanel, label } from '../art/draw.js';
import { createButton } from '../ui/Button.js';
import { tween, ease } from '../core/tween.js';
import { createSlider } from './Slider.js';

const L = 80, R = 730, T = 70, B = 500;
const T_MIN = -300, T_MAX = 120;

/**
 * Đồ thị ngoại suy: bấm 2 điểm đo để nối thành đường thẳng, kéo dài về phía lạnh,
 * rồi đọc nhiệt độ tại đó đường thẳng chạm trục hoành.
 *   createExtrapolation({ ticker, points: [{ t: 0, y: 100 }, ...], yLabel, yMax, onSolved })
 */
export function createExtrapolation({ ticker, points, yLabel, yMax, tolerance = 6, onSolved }) {
  const view = new Container();
  const panel = createPanel(760, 580);
  panel.position.set(40, 105);
  view.addChild(panel);

  const sx = (t) => L + ((t - T_MIN) / (T_MAX - T_MIN)) * (R - L);
  const sy = (v) => B - (v / yMax) * (B - T);

  const axes = new Graphics().moveTo(L, T - 20).lineTo(L, B).lineTo(R, B).stroke(INK(3));
  panel.addChild(axes);
  for (let t = -300; t <= 100; t += 50) {
    axes.moveTo(sx(t), B).lineTo(sx(t), B + 8).stroke(INK(2));
    const n = label(String(t), 15);
    n.position.set(sx(t), B + 24);
    panel.addChild(n);
  }
  const xName = label('t (°C)', 18, C.ink, { fontWeight: 'bold' });
  xName.position.set((L + R) / 2, B + 52);
  const yName = label(yLabel, 18, C.ink, { fontWeight: 'bold' }, 0);
  yName.position.set(20, 14);
  const line = new Graphics();
  panel.addChild(xName, yName, line);

  const msg = label('Bấm vào hai điểm đo để nối chúng bằng một đường thẳng.', 20, C.parchment,
    { align: 'left', wordWrap: true, wordWrapWidth: 410, lineHeight: 30 }, 0);
  msg.position.set(835, 130);
  view.addChild(msg);

  const picked = [];
  let zero = null;
  let grow = 0;
  let tEnd = 0;
  const valueAt = (t) => {
    const [a, b] = picked;
    return a.y + ((b.y - a.y) * (t - a.t)) / (b.t - a.t);
  };
  const draw = () => {
    line.clear();
    if (picked.length < 2) return;
    const [a, b] = [...picked].sort((p, q) => p.t - q.t);
    const reach = a.t + (b.t - a.t) * grow;
    line.moveTo(sx(a.t), sy(a.y)).lineTo(sx(reach), sy(valueAt(reach))).stroke({ width: 4, color: C.tealDark });
    if (grow < 1 || tEnd >= a.t) return;
    // phần ngoại suy vẽ nét đứt: đây không phải số đo
    for (let t = a.t; t > tEnd; t -= 10) {
      const to = Math.max(tEnd, t - 6);
      if (valueAt(to) < -yMax * 0.06) break;
      line.moveTo(sx(t), sy(valueAt(t))).lineTo(sx(to), sy(valueAt(to)))
        .stroke({ width: 4, color: valueAt(to) < -0.5 ? C.rust : C.teal });
    }
    if (valueAt(tEnd) >= -yMax * 0.06) {
      line.circle(sx(tEnd), sy(valueAt(tEnd)), 7).fill(C.gold).circle(sx(tEnd), sy(valueAt(tEnd)), 7).stroke(INK(2));
    }
  };

  const slider = createSlider({
    min: T_MIN, max: 0, step: 1, value: 0, width: 360, text: 'Kéo dài đến', unit: '°C',
    onChange: (t) => { tEnd = t; draw(); },
  });
  slider.view.position.set(850, 380);
  slider.setEnabled(false);
  const read = createButton('Đọc nhiệt độ này', () => {
    if (Math.abs(tEnd - zero) <= tolerance) {
      read.setEnabled(false);
      slider.setEnabled(false);
      msg.text = `Đúng rồi: đường thẳng chạm trục hoành ở khoảng ${Math.round(zero)} °C.\nĐây là giá trị ngoại suy, không ai đo trực tiếp ở nhiệt độ này.`;
      tween(ticker, { duration: 3.5, ease: ease.linear, owner: view, done: onSolved });
    } else {
      msg.text = valueAt(tEnd) > 0
        ? 'Đường thẳng chưa chạm trục hoành. Kéo dài thêm về phía lạnh.'
        : 'Đi quá rồi: giá trị đã âm, điều đó vô lý. Lùi lại đến đúng chỗ cắt trục.';
    }
  }, { width: 260, fontSize: 20 });
  read.position.set(1030, 460);
  read.setEnabled(false);
  view.addChild(slider.view, read);

  for (const p of points) {
    const dot = new Graphics().circle(0, 0, 9).fill(C.rust).circle(0, 0, 9).stroke(INK(3));
    dot.position.set(sx(p.t), sy(p.y));
    dot.hitArea = new Circle(0, 0, 22);
    dot.eventMode = 'static';
    dot.cursor = 'pointer';
    const tag = label(String(p.y).replace('.', ','), 16, C.ink, { fontWeight: 'bold' });
    tag.position.set(sx(p.t), sy(p.y) - 24);
    dot.on('pointertap', () => {
      if (picked.length >= 2 || picked.includes(p)) return;
      picked.push(p);
      dot.scale.set(1.35);
      if (picked.length < 2) return;
      const [a, b] = picked;
      zero = a.t - (a.y * (b.t - a.t)) / (b.y - a.y);
      tween(ticker, {
        duration: 0.8, owner: view,
        update: (e) => { grow = e; draw(); },
        done: () => {
          slider.setEnabled(true);
          read.setEnabled(true);
          msg.text = 'Giờ hãy kéo dài đường thẳng về phía lạnh. Tìm nhiệt độ mà tại đó nó chạm trục hoành.';
        },
      });
    });
    panel.addChild(dot, tag);
  }
  return view;
}
