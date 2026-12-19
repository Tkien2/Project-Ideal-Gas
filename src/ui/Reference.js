import { Container, Graphics } from 'pixi.js';
import { C } from '../art/theme.js';
import { createPanel, label } from '../art/draw.js';
import { createButton } from './Button.js';
import { symbolGroups } from './symbols.js';

const PAGE_W = 420;
const PAGE_H = 530;
const TOP = 62; // chỗ bắt đầu vùng cuộn, dưới tiêu đề
const X = 20;
const Y = 150;

/** Bảng tra cứu ký hiệu ở bên trái. Nhiều mục thì cuộn bằng con lăn chuột (như sổ tay). */
export function createReference() {
  const view = new Container();
  const page = createPanel(PAGE_W, PAGE_H);
  page.position.set(X, Y);
  page.visible = false;
  page.eventMode = 'static'; // không cho bấm xuyên qua

  const heading = label('Bảng ký hiệu', 24, C.woodDark, { fontWeight: 'bold' });
  heading.position.set(PAGE_W / 2, 32);
  const list = new Container();
  list.position.set(0, TOP);
  const mask = new Graphics().rect(0, TOP, PAGE_W, PAGE_H - TOP - 12).fill(0xffffff);
  list.mask = mask;
  page.addChild(heading, list, mask);

  let y = 8;
  for (const group of symbolGroups) {
    const title = label(group.title, 19, C.tealDark, { fontWeight: 'bold' }, 0);
    title.position.set(24, y);
    list.addChild(title);
    y += title.height + 4;
    for (const { symbol, text } of group.items) {
      const sym = label(symbol, 22, C.woodDark, { fontWeight: 'bold', align: 'left' }, 0);
      sym.position.set(24, y);
      const body = label(text, 16, C.ink, { align: 'left', wordWrap: true, wordWrapWidth: 290, lineHeight: 22 }, 0);
      body.position.set(104, y + 2);
      list.addChild(sym, body);
      y += Math.max(sym.height, body.height) + 8;
    }
    y += 14;
  }
  const contentH = y;

  let scroll = 0;
  const clampScroll = () => {
    const min = Math.min(0, PAGE_H - TOP - 20 - contentH);
    scroll = Math.max(min, Math.min(0, scroll));
    list.y = TOP + scroll;
  };
  page.on('wheel', (e) => { scroll -= e.deltaY * 0.6; clampScroll(); });

  const toggle = createButton('Ký hiệu', () => { page.visible = !page.visible; }, { width: 170, height: 46, fontSize: 20 });
  toggle.position.set(X + 85, 123);
  view.addChild(page, toggle);
  return view;
}
