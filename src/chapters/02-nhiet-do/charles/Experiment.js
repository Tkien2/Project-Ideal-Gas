import { Container, Graphics } from 'pixi.js';
import { C, INK } from '../../../art/theme.js';
import { label } from '../../../art/draw.js';
import { createButton } from '../../../ui/Button.js';
import { createSlider } from '../../../lab/Slider.js';
import { GASES, volume } from './model.js';

export function createExperiment({ complete }) {
  const view = new Container();
  const g = new Graphics();
  view.addChild(g);
  const x = (i) => 150 + i * 160;
  GASES.forEach((gas, i) => {
    const name = label(gas.name, 17, C.parchment, { wordWrap: true, wordWrapWidth: 140 });
    name.position.set(x(i), 540);
    view.addChild(name);
  });
  const start = label('vạch mức ban đầu', 16, C.goldLight, { fontStyle: 'italic' });
  start.position.set(150, 135);
  view.addChild(start);

  let heated = false;
  const draw = (r) => {
    g.clear();
    g.rect(60, 440, 800, 70).fill(C.tealDark).rect(60, 440, 800, 70).stroke(INK(5));
    GASES.forEach((gas, i) => {
      const level = 170 + volume(gas, r) * 1.6; // mặt nước trong ống
      const cx = x(i);
      const body = () => g.moveTo(cx - 36, 490).lineTo(cx - 36, 200).arc(cx, 200, 36, Math.PI, 0).lineTo(cx + 36, 490);
      body().fill(C.teal);
      g.rect(cx - 36, 200, 72, level - 200).fill(0xb9c7b0);
      g.circle(cx, 200, 36).fill(0xb9c7b0);
      g.moveTo(cx - 36, level).lineTo(cx + 36, level).stroke(INK(3));
      body().stroke(INK(5));
      g.moveTo(cx - 24, 205).lineTo(cx - 24, 420).stroke({ width: 3, color: C.white, alpha: 0.5 });
    });
    for (let px = 70; px < 850; px += 22) g.moveTo(px, 330).lineTo(px + 11, 330).stroke({ width: 3, color: C.rust });
  };

  const msg = label('Kéo thanh nhiệt độ đến khi nước sôi và quan sát mặt nước trong từng ống.', 20, C.parchment,
    { align: 'left', wordWrap: true, wordWrapWidth: 340, lineHeight: 30 }, 0);
  msg.position.set(900, 120);

  const question = new Container();
  question.visible = false;
  const answers = [
    ['Nó nặng hơn các khí kia', 'Hydro và oxy nặng nhẹ rất khác nhau mà vẫn nở như nhau.'],
    ['Khí đã tan trong nước thoát thêm ra', null],
    ['Ống của nó được đun nóng hơn', 'Cả năm ống đứng chung một nguồn nhiệt.'],
  ];
  answers.forEach(([text, wrong], i) => {
    const b = createButton(text, () => (wrong ? (msg.text = wrong) : complete()), { width: 360, height: 52, fontSize: 17 });
    b.position.set(1065, 400 + i * 72);
    question.addChild(b);
  });

  const slider = createSlider({
    max: 80, step: 1, width: 520, text: 'Nhiệt độ', unit: '°Ré',
    onChange: (r) => { draw(r); if (r === 80) heated = true; },
    onRelease: () => {
      if (!heated) return;
      question.visible = true;
      msg.text = 'Bốn khí đẩy nước xuống ngang nhau. Vì sao khí thứ năm khác hẳn?';
    },
  });
  slider.view.position.set(200, 640);
  view.addChild(slider.view, msg, question);
  return { view };
}
