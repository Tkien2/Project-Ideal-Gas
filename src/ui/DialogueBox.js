import { Container, Graphics, Rectangle } from 'pixi.js';
import { C, INK } from '../art/theme.js';
import { createPanel, label } from '../art/draw.js';
import { portraits } from '../art/portraits.js';
import { W, H } from '../core/layout.js';

/**
 * Hộp thoại kiểu visual novel.
 *
 * await showDialogue(view, game.ticker, [
 *   { speaker: 'Boyle', portrait: 'boyle', text: 'Xin chào', show: 'boyle-lab' },
 * ], { onLine: (line) => ... });
 *
 *  - portrait: id trong art/portraits.js, hiện khung chân dung nhỏ cạnh lời thoại
 *  - show: id ảnh minh họa, được gọi qua onLine
 * Bấm chuột / Enter / Space: hiện hết câu, bấm lần nữa: sang câu tiếp.
 */
export function showDialogue(parent, ticker, lines, { onLine } = {}) {
  return new Promise((resolve) => {
    const root = new Container();
    root.hitArea = new Rectangle(0, 0, W, H); // bắt mọi cú bấm, kể cả chỗ trống
    const dim = new Graphics()
      .rect(0, H - 300, W, 300).fill({ color: C.ink, alpha: 0.18 })
      .rect(0, H - 240, W, 240).fill({ color: C.ink, alpha: 0.22 });
    const box = createPanel(1120, 190);
    box.position.set(80, H - 215);

    const avatar = new Container();
    avatar.position.set(24, 25);
    const speaker = label('', 24, C.tealDark, { fontWeight: 'bold' }, 0);
    speaker.position.set(34, 20);
    const body = label('', 24, C.ink, { align: 'left', wordWrap: true, wordWrapWidth: 1050, lineHeight: 34 }, 0);
    body.position.set(34, 62);
    const next = label('▼', 20, C.goldDark);
    next.position.set(1082, 160);
    box.addChild(avatar, speaker, body, next);
    root.addChild(dim, box);
    parent.addChild(root);

    const setAvatar = (id) => {
      avatar.removeChildren().forEach((c) => c.destroy({ children: true }));
      const make = portraits[id];
      const left = make ? 176 : 34;
      speaker.x = body.x = left;
      body.style.wordWrapWidth = 1088 - left;
      if (!make) return;
      const frame = new Graphics().roundRect(0, 0, 124, 140, 10).fill(C.tealDark);
      const bust = make();
      bust.scale.set(0.6);
      bust.position.set(62, 122);
      const mask = new Graphics().roundRect(0, 0, 124, 140, 10).fill(0xffffff);
      bust.mask = mask;
      const edge = new Graphics().roundRect(0, 0, 124, 140, 10).stroke(INK(4));
      avatar.addChild(frame, bust, mask, edge);
    };

    let index = 0;
    let shown = 0;
    const full = () => lines[index].text;

    const show = () => {
      const line = lines[index];
      shown = 0;
      speaker.text = line.speaker ?? '';
      body.text = '';
      setAvatar(line.portrait);
      onLine?.(line);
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
