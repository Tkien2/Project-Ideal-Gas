import { Container, Graphics, Rectangle } from 'pixi.js';
import { C } from '../art/theme.js';
import { label } from '../art/draw.js';
import { W, H } from '../core/layout.js';
import { tween, ease } from '../core/tween.js';

/**
 * Thẻ tiêu đề toàn màn hình (đầu mỗi mục, cuối chương). Bấm hoặc Enter để bỏ qua.
 * await showTitleCard(view, game.ticker, { kicker: 'Florence · 1643', title: 'Torricelli', subtitle: '...' });
 */
export function showTitleCard(parent, ticker, { kicker = '', title = '', subtitle = '' }) {
  return new Promise((resolve) => {
    const root = new Container();
    root.eventMode = 'static';
    root.hitArea = new Rectangle(0, 0, W, H);
    root.alpha = 0;

    const bg = new Graphics().rect(0, 0, W, H).fill(C.night);
    const orn = new Graphics()
      .moveTo(380, 372).lineTo(610, 372).moveTo(670, 372).lineTo(900, 372).stroke({ width: 2, color: C.gold })
      .poly([640, 358, 654, 372, 640, 386, 626, 372]).fill(C.gold);
    const k = label(kicker, 26, C.gold, { letterSpacing: 5 });
    k.position.set(W / 2, 270);
    const t = label(title, 62, C.parchment, { fontWeight: 'bold', stroke: { color: C.ink, width: 6, join: 'round' } });
    t.position.set(W / 2, 330);
    const s = label(subtitle, 28, C.tealLight, { fontStyle: 'italic', wordWrap: true, wordWrapWidth: 900 });
    s.position.set(W / 2, 440);
    root.addChild(bg, orn, k, t, s);
    parent.addChild(root);

    let skip = false;
    const onKey = (e) => { if (e.key === 'Enter' || e.key === ' ') skip = true; };
    window.addEventListener('keydown', onKey);
    root.on('pointertap', () => { skip = true; });
    const finish = () => { window.removeEventListener('keydown', onKey); if (!root.destroyed) root.destroy({ children: true }); resolve(); };
    root.on('destroyed', () => window.removeEventListener('keydown', onKey));

    const fadeOut = () => tween(ticker, { duration: 0.5, owner: root, update: (e) => { root.alpha = 1 - e; }, done: finish });
    tween(ticker, {
      duration: 0.6, ease: ease.out, owner: root, update: (e) => { root.alpha = e; },
      done: () => {
        let waited = 0;
        const hold = (tk) => {
          waited += tk.deltaTime / 60;
          if (root.destroyed) { ticker.remove(hold); return; }
          if (skip || waited > 2.8) { ticker.remove(hold); fadeOut(); }
        };
        ticker.add(hold);
      },
    });
  });
}
