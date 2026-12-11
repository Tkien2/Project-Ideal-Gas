import { Graphics } from 'pixi.js';
import { C, INK } from '../art/theme.js';
import { createPanel, label } from '../art/draw.js';

/** Đồ thị điểm. graph.addPoint(x, y) */
export function createGraph({ xLabel, yLabel, xMax, yMax, width = 400, height = 320 }) {
  const view = createPanel(width, height);
  const left = 46;
  const bottom = height - 42;
  const axes = new Graphics().moveTo(left, 30).lineTo(left, bottom).lineTo(width - 20, bottom).stroke(INK(3));
  const x = label(xLabel, 17);
  x.position.set(width / 2, height - 18);
  const y = label(yLabel, 17, C.ink, {}, 0);
  y.position.set(12, 6);
  const dots = new Graphics();
  view.addChild(axes, x, y, dots);

  const addPoint = (px, py) => {
    const sx = left + (px / xMax) * (width - 20 - left);
    const sy = bottom - (py / yMax) * (bottom - 30);
    dots.circle(sx, sy, 6).fill(C.rust).circle(sx, sy, 6).stroke(INK(2));
  };
  return { view, addPoint };
}
