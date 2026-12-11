import { Container, Graphics } from 'pixi.js';
import { C } from '../art/theme.js';
import { createPanel, label } from '../art/draw.js';
import { W, H } from '../core/layout.js';

/**
 * Hộp thoại kiểu visual novel.
 * await showDialogue(view, ticker, [{ speaker: 'Boyle', text: 'Xin chào' }]);
 * Bấm chuột / Enter / Space: hiện hết câu, bấm lần nữa: sang câu tiếp.
 */
export function showDialogue(parent, ticker, lines) {
  return new Promise((resolve) => {
    const root = new Container();
    // lớp mờ phủ kín, chặn bấm vào thứ phía sau
    const blocker = new Graphics().rect(0, 0, W, H).fill({ color: C.ink, alpha: 0.35 });
    const box = createPanel(1120, 190);
    box.position.set(80, H - 215);
    const speaker = label('', 24, C.tealDark, { fontWeight: 'bold' }, 0);
    speaker.position.set(34, 20);
    const body = label('', 24, C.ink, { align: 'left', wordWrap: true, wordWrapWidth: 1050, lineHeight: 34 }, 0);
    body.position.set(34, 62);
    const next = label('▼', 20, C.goldDark);
    next.position.set(1082, 160);
    box.addChild(speaker, body, next);
    root.addChild(blocker, box);
    parent.addChild(root);

    let index = 0;
    let shown = 0;
    const full = () => lines[index].text;

    const show = () => {
      shown = 0;
      speaker.text = lines[index].speaker ?? '';
      body.text = '';
    };
    const type = (tk) => {
      shown = Math.min(full().length, shown + 0.9 * tk.deltaTime);
      body.text = full().slice(0, Math.floor(shown));
      next.visible = shown >= full().length;
    };
    const advance = () => {
      if (shown < full().length) { shown = full().length; body.text = full(); return; }
      index += 1;
      if (index < lines.length) return show();
      cleanup();
      root.destroy({ children: true });
      resolve();
    };
    const onKey = (e) => { if (!e.repeat && (e.key === 'Enter' || e.key === ' ')) advance(); };
    const cleanup = () => {
      ticker.remove(type);
      window.removeEventListener('keydown', onKey);
    };

    root.eventMode = 'static';
    root.cursor = 'pointer';
    root.on('pointertap', advance);
    root.on('destroyed', cleanup); // đổi màn giữa chừng
    window.addEventListener('keydown', onKey);
    ticker.add(type);
    show();
  });
}
