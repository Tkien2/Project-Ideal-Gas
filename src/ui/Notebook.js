import { Container, Graphics } from 'pixi.js';
import { C } from '../art/theme.js';
import { createPanel, label } from '../art/draw.js';
import { createButton } from './Button.js';
import { W } from '../core/layout.js';

const PAGE_W = 400;
const PAGE_H = 600;
const TOP = 62; // chỗ bắt đầu vùng cuộn, dưới tiêu đề

/** Sổ tay góc phải. Tự cập nhật khi state có ghi chú mới. Nhiều ghi chú thì cuộn bằng con lăn chuột. */
export function createNotebook(state) {
  const view = new Container();
  const page = createPanel(PAGE_W, PAGE_H);
  page.position.set(W - 420, 90);
  page.visible = false;
  page.eventMode = 'static'; // không cho bấm xuyên qua

  const heading = label('Sổ tay khám phá', 24, C.woodDark, { fontWeight: 'bold' });
  heading.position.set(PAGE_W / 2, 32);
  const list = new Container();
  list.position.set(0, TOP);
  const mask = new Graphics().rect(0, TOP, PAGE_W, PAGE_H - TOP - 12).fill(0xffffff);
  list.mask = mask;
  page.addChild(heading, list, mask);

  let scroll = 0;
  let contentH = 0;
  const clampScroll = () => {
    const min = Math.min(0, PAGE_H - TOP - 20 - contentH);
    scroll = Math.max(min, Math.min(0, scroll));
    list.y = TOP + scroll;
  };
  page.on('wheel', (e) => { scroll -= e.deltaY * 0.6; clampScroll(); });

  const toggle = createButton('Sổ tay', () => {
    page.visible = !page.visible;
    render();
  }, { width: 170, height: 46, fontSize: 20 });
  toggle.position.set(W - 110, 45);
  view.addChild(page, toggle);

  let seen = state.notes.length;
  function render() {
    list.removeChildren().forEach((c) => c.destroy());
    let y = 8;
    for (const note of state.notes) {
      const wrap = { align: 'left', wordWrap: true, wordWrapWidth: 352 };
      const title = label(note.title, 19, C.tealDark, { ...wrap, fontWeight: 'bold' }, 0);
      title.position.set(24, y);
      const text = label(note.text, 17, C.ink, { ...wrap, lineHeight: 24 }, 0);
      text.position.set(24, y + title.height + 4);
      list.addChild(title, text);
      y += title.height + text.height + 22;
    }
    contentH = y;
    clampScroll();
    if (page.visible) seen = state.notes.length;
    toggle.setText(state.notes.length > seen ? 'Sổ tay (mới!)' : 'Sổ tay');
  }
  state.subscribe(render);
  render();
  return view;
}
