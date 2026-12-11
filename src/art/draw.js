import { Container, Graphics, Text } from 'pixi.js';
import { C, SERIF, INK } from './theme.js';

/** Mảng màu phẳng có viền mực */
export function shape(g, points, color, line = 4) {
  g.poly(points).fill(color);
  if (line) g.poly(points).stroke(INK(line));
  return g;
}

/** Mảng bóng cel-shade */
export function shade(g, points, color, alpha = 1) {
  g.poly(points).fill({ color, alpha });
  return g;
}

/** Chữ, mặc định canh giữa. Truyền anchor = 0 để canh góc trên trái */
export function label(text, size = 20, color = C.ink, extra = {}, anchor = 0.5) {
  const t = new Text({
    text,
    style: { fontFamily: SERIF, fontSize: size, fill: color, align: 'center', padding: 12, ...extra },
  });
  t.anchor.set(anchor);
  return t;
}

/** Tấm giấy da có viền, gốc ở góc trên trái */
export function createPanel(width, height, color = C.parchment) {
  const panel = new Container();
  const g = new Graphics();
  g.roundRect(6, 8, width, height, 10).fill({ color: C.ink, alpha: 0.45 });
  g.roundRect(0, 0, width, height, 10).fill(color);
  g.roundRect(0, 0, width, height, 10).stroke(INK(4));
  panel.addChild(g);
  return panel;
}
