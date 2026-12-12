import { Graphics } from 'pixi.js';
import { C, INK } from '../art/theme.js';
import { createPanel, label } from '../art/draw.js';

/**
 * Danh sách mục tiêu có ô tick.
 * const list = createChecklist([{ id: 'fill', text: 'Đổ thủy ngân' }]);
 * list.check('fill'); list.allDone
 */
export function createChecklist(items, { width = 540, title = 'Mục tiêu' } = {}) {
  const view = createPanel(width, 52 + items.length * 32);
  const head = label(title, 20, C.woodDark, { fontWeight: 'bold' }, 0);
  head.position.set(20, 10);
  view.addChild(head);

  const done = new Set();
  const marks = {};
  items.forEach((item, i) => {
    const y = 48 + i * 32;
    const box = new Graphics().roundRect(20, y, 20, 20, 4).fill(C.parchmentDark).roundRect(20, y, 20, 20, 4).stroke(INK(3));
    const mark = new Graphics().moveTo(24, y + 11).lineTo(30, y + 17).lineTo(38, y + 4).stroke({ width: 4, color: C.tealDark, join: 'round', cap: 'round' });
    mark.visible = false;
    marks[item.id] = mark;
    const text = label(item.text, 18, C.ink, {}, 0);
    text.position.set(52, y - 4);
    view.addChild(box, mark, text);
  });

  return {
    view,
    check(id) { done.add(id); if (marks[id]) marks[id].visible = true; },
    isDone: (id) => done.has(id),
    get allDone() { return items.every((i) => done.has(i.id)); },
  };
}
