import { Container, Graphics } from 'pixi.js';
import { C, INK } from '../../../art/theme.js';
import { label } from '../../../art/draw.js';
import { createButton } from '../../../ui/Button.js';
import { createSlider } from '../../../lab/Slider.js';
import { GASES, volume } from './model.js';

const CLOSED = 200; // đầu kín của ống
const L0 = 370; // chiều dài cột khí ban đầu (px)
const OPEN = 830; // đầu hở, thò ra ngoài bể
const rowY = (i) => 205 + i * 68;

export function createExperiment({ complete }) {
  const view = new Container();
  const g = new Graphics();
  view.addChild(g);
  GASES.forEach((name, i) => {
    const t = label(name, 18, C.parchment, { align: 'left' }, 0);
    t.position.set(96, rowY(i) - 11);
    view.addChild(t);
  });
  const start = label('vạch ban đầu', 16, C.goldLight, { fontStyle: 'italic' });
  start.position.set(CLOSED + L0, 140);
  view.addChild(start);
  const openEnd = label('đầu hở', 16, C.goldLight, { fontStyle: 'italic' });
  openEnd.position.set(OPEN - 30, 140);
  view.addChild(openEnd);

  let heated = false;
  const draw = (r) => {
    g.clear();
    // bể nước đun chung cho cả năm ống; nước nóng dần
    g.rect(175, 165, 620, 355).fill(r < 40 ? 0x6f9b8f : r < 70 ? 0x5f8f86 : 0x4f827c);
    g.moveTo(175, 160).lineTo(175, 520).lineTo(795, 520).lineTo(795, 160).stroke(INK(5));
    const drop = CLOSED + L0 * volume(r);
    GASES.forEach((_, i) => {
      const y = rowY(i);
      // ống thủy tinh: kín bên trái, hở bên phải
      const glass = () => g.moveTo(OPEN, y - 17).lineTo(CLOSED, y - 17).quadraticCurveTo(CLOSED - 12, y - 17, CLOSED - 12, y - 5)
        .lineTo(CLOSED - 12, y + 5).quadraticCurveTo(CLOSED - 12, y + 17, CLOSED, y + 17).lineTo(OPEN, y + 17);
      glass().fill(0x9fbdb2);
      g.rect(CLOSED - 6, y - 12, drop - CLOSED + 6, 24).fill(0xd8d8bd); // khí
      g.roundRect(drop - 2, y - 14, 28, 28, 12).fill(C.mercury).roundRect(drop - 2, y - 14, 28, 28, 12).stroke(INK(3));
      g.ellipse(drop + 2, y - 8, 4, 2).fill({ color: C.white, alpha: 0.55 });
      glass().stroke(INK(4));
      g.moveTo(CLOSED + 6, y - 9).lineTo(CLOSED + 300, y - 9).stroke({ width: 3, color: C.white, alpha: 0.55 });
    });
    for (let y = 165; y < 515; y += 20) g.moveTo(CLOSED + L0, y).lineTo(CLOSED + L0, y + 10).stroke({ width: 3, color: C.rust });
  };

  const msg = label('Mỗi ống nhốt một lượng khí bằng nhau sau một giọt thủy ngân; đầu kia để hở. Kéo nhiệt độ đến khi nước sôi.', 20, C.parchment,
    { align: 'left', wordWrap: true, wordWrapWidth: 390, lineHeight: 30 }, 0);
  msg.position.set(845, 120);

  const question = new Container();
  question.visible = false;
  const answers = [
    ['Khí nặng nở nhiều hơn', 'Hãy so vị trí năm giọt thủy ngân: giọt nào đi xa hơn?'],
    ['Các khí nở gần như nhau', null],
    ['Mỗi khí nở một kiểu', 'Hãy so vị trí năm giọt thủy ngân: chúng có lệch nhau không?'],
  ];
  answers.forEach(([text, wrong], i) => {
    const b = createButton(text, () => (wrong ? (msg.text = wrong) : complete()), { width: 360, height: 52, fontSize: 18 });
    b.position.set(1065, 400 + i * 72);
    question.addChild(b);
  });

  const slider = createSlider({
    max: 80, step: 1, width: 520, text: 'Nhiệt độ', unit: '°Ré',
    onChange: (r) => { draw(r); if (r === 80) heated = true; },
    onRelease: () => {
      if (!heated) return;
      question.visible = true;
      msg.text = 'Khí nóng lên, nở ra và đẩy giọt thủy ngân trượt đi. Bạn rút ra điều gì?';
    },
  });
  slider.view.position.set(200, 640);
  view.addChild(slider.view, msg, question);
  return { view };
}