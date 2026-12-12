import { Container, Graphics } from 'pixi.js';
import { C, INK } from '../../../art/theme.js';
import { label } from '../../../art/draw.js';
import { createButton } from '../../../ui/Button.js';
import { createSlider } from '../../../lab/Slider.js';
import { createDataTable } from '../../../lab/DataTable.js';
import { createGraph } from '../../../lab/Graph.js';
import { H_MAX, L0, pressure, airLength } from './model.js';

const SCALE = 2.5; // px cho mỗi cm
const ZERO = 620; // mực thủy ngân ban đầu

export function createExperiment({ complete }) {
  const view = new Container();

  // Ống chữ J
  const tube = new Graphics();
  view.addChild(tube);
  const top = ZERO - L0 * SCALE;
  const drawTube = (h) => {
    const closed = ZERO - (L0 - airLength(h)) * SCALE;
    const open = closed - h * SCALE;
    tube.clear();
    tube.rect(120, top, 44, 660 - top).fill(C.tealLight).rect(230, 130, 44, 530).fill(C.tealDark);
    tube.rect(120, closed, 44, 660 - closed).fill(C.mercury);
    tube.rect(230, open, 44, 660 - open).fill(C.mercury);
    tube.rect(120, 660, 154, 30).fill(C.mercury);
    tube.moveTo(120, top).lineTo(120, 690).lineTo(274, 690).lineTo(274, 130).stroke(INK(5));
    tube.moveTo(230, 130).lineTo(230, 660).lineTo(164, 660).lineTo(164, top).lineTo(120, top).stroke(INK(5));
  };
  const air = label('khí', 18, C.parchment);
  air.position.set(142, top - 20);
  view.addChild(air);

  // Điều khiển và số liệu
  const record = (h) => {
    if (table.rows.some((r) => r[0] === h)) return;
    const p = pressure(h);
    const V = Number(airLength(h).toFixed(1));
    table.addRow([h, p, V]);
    graph.addPoint(V, p);
    if (table.rows.length >= 4) question.visible = true;
  };
  const slider = createSlider({ max: H_MAX, step: 4, text: 'Chênh lệch h', unit: 'cm', onChange: drawTube, onRelease: record });
  slider.view.position.set(350, 170);
  const hint = label('Kéo thanh rồi thả tay: mỗi lần thả là một lần đo.', 17, C.parchmentDark, {}, 0);
  hint.position.set(350, 205);
  const table = createDataTable({ columns: ['h (cm)', 'p (cmHg)', 'V (cm)'] });
  table.view.position.set(340, 300);
  const graph = createGraph({ xLabel: 'V (chiều dài cột khí, cm)', yLabel: 'p (cmHg)', xMax: 65, yMax: 240, width: 470, height: 360 });
  graph.view.position.set(760, 110);

  const question = new Container();
  question.visible = false;
  const ask = label('Đại lượng nào gần như không đổi?', 22, C.parchment);
  ask.position.set(995, 520);
  const feedback = label('', 18, C.goldLight);
  feedback.position.set(995, 650);
  question.addChild(ask, feedback);
  ['p + V', 'p × V', 'p ÷ V'].forEach((text, i) => {
    const button = createButton(text, () => {
      if (text === 'p × V') return complete();
      feedback.text = 'Chưa chính xác, so sánh ở các dòng khác nhau';
    }, { width: 140 });
    button.position.set(835 + i * 160, 585);
    question.addChild(button);
  });

  view.addChild(slider.view, hint, table.view, graph.view, question);
  return { view };
}
