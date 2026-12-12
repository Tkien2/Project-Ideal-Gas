import { Container, Graphics } from 'pixi.js';
import { C, INK } from '../art/theme.js';
import { label } from '../art/draw.js';

/** Thanh kéo. onChange(value) được gọi mỗi khi giá trị đổi. */
export function createSlider({ min = 0, max = 100, step = 1, value = min, width = 260, text = '', unit = '', onChange, onRelease }) {
  const view = new Container();
  const title = label('', 19, C.parchment, {}, 0);
  title.position.set(0, -46);
  const track = new Graphics().roundRect(0, -6, width, 12, 6).fill(C.parchmentDark)
    .roundRect(0, -6, width, 12, 6).stroke(INK(3));
  const knob = new Graphics().circle(0, 0, 16).fill(C.gold).circle(0, 0, 16).stroke(INK(4));
  view.addChild(title, track, knob);

  let current = value;
  let dragging = false;
  const set = (v) => {
    current = Math.min(max, Math.max(min, Math.round(v / step) * step));
    knob.x = ((current - min) / (max - min)) * width;
    title.text = `${text}: ${current} ${unit}`;
    onChange?.(current);
  };
  const fromPointer = (e) => set(min + (view.toLocal(e.global).x / width) * (max - min));

  view.eventMode = 'static';
  view.cursor = 'pointer';
  view.on('pointerdown', (e) => { dragging = true; fromPointer(e); });
  view.on('globalpointermove', (e) => { if (dragging) fromPointer(e); });
  const release = () => { if (!dragging) return; dragging = false; onRelease?.(current); };
  view.on('pointerup', release);
  view.on('pointerupoutside', release);
  set(value);

  /** Bật/tắt thanh kéo */
  const setEnabled = (on) => { view.eventMode = on ? 'static' : 'none'; view.alpha = on ? 1 : 0.45; };
  return { view, set, setEnabled, get value() { return current; } };
}
