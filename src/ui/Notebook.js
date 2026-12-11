import { Container } from 'pixi.js';
import { C } from '../art/theme.js';
import { createPanel, label } from '../art/draw.js';
import { createButton } from './Button.js';
import { W } from '../core/layout.js';

/** Sổ tay góc phải. Tự cập nhật khi state có ghi chú mới. */
export function createNotebook(state) {
  const view = new Container();
  const page = createPanel(400, 600);
  page.position.set(W - 420, 90);
  page.visible = false;
  page.eventMode = 'static'; // không cho bấm xuyên qua
  const list = new Container();
  page.addChild(list);

  const toggle = createButton('Sổ tay', () => {
    page.visible = !page.visible;
    render();
  }, { width: 170, height: 46, fontSize: 20 });
  toggle.position.set(W - 110, 45);
  view.addChild(page, toggle);

  let seen = state.notes.length;
  function render() {
    list.removeChildren().forEach((c) => c.destroy());
    const heading = label('Sổ tay khám phá', 24, C.woodDark, { fontWeight: 'bold' });
    heading.position.set(200, 32);
    list.addChild(heading);
    let y = 70;
    for (const note of state.notes) {
      const wrap = { align: 'left', wordWrap: true, wordWrapWidth: 352 };
      const title = label(note.title, 19, C.tealDark, { ...wrap, fontWeight: 'bold' }, 0);
      title.position.set(24, y);
      const text = label(note.text, 17, C.ink, wrap, 0);
      text.position.set(24, y + title.height - 12);
      list.addChild(title, text);
      y += title.height + text.height - 12;
    }
    if (page.visible) seen = state.notes.length;
    toggle.children[1].text = state.notes.length > seen ? 'Sổ tay (mới!)' : 'Sổ tay';
  }
  state.subscribe(render);
  render();
  return view;
}
