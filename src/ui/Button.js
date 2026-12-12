import { Container, Graphics } from 'pixi.js';
import { C, INK } from '../art/theme.js';
import { label } from '../art/draw.js';

/** Nút bấm, gốc ở tâm nút */
export function createButton(text, onPress, { width = 220, height = 56, fontSize = 22 } = {}) {
  const btn = new Container();
  const g = new Graphics();
  const t = label(text, fontSize, C.ink, { fontWeight: 'bold' });

  const paint = (hover) => {
    g.clear();
    g.roundRect(-width / 2, -height / 2 + 5, width, height, 10).fill(C.ink);
    g.roundRect(-width / 2, -height / 2, width, height, 10).fill(hover ? C.goldLight : C.gold);
    g.roundRect(-width / 2, -height / 2, width, height, 10).stroke(INK(4));
  };
  paint(false);
  btn.addChild(g, t);

  btn.eventMode = 'static';
  btn.cursor = 'pointer';
  btn.on('pointerover', () => paint(true));
  btn.on('pointerout', () => paint(false));
  btn.on('pointertap', () => onPress?.());
  /** Bật/tắt nút. Nút tắt bị mờ và không bấm được. */
  btn.setEnabled = (on) => {
    btn.eventMode = on ? 'static' : 'none';
    btn.alpha = on ? 1 : 0.45;
    if (!on) paint(false);
  };
  btn.setText = (text) => { t.text = text; };
  return btn;
}
