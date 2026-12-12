import { createPanel, label } from '../art/draw.js';
import { C } from '../art/theme.js';
import { W } from '../core/layout.js';
import { tween, wait, ease } from '../core/tween.js';

/** Thông báo nhỏ phía trên màn hình: showToast(view, game.ticker, 'Đã thêm vào sổ tay: ...') */
export async function showToast(parent, ticker, text) {
  const toast = createPanel(560, 52);
  toast.position.set(W / 2 - 280, 96);
  toast.alpha = 0;
  const t = label(text, 19, C.tealDark, { fontWeight: 'bold' });
  t.position.set(280, 27);
  toast.addChild(t);
  parent.addChild(toast);
  await new Promise((r) => tween(ticker, { duration: 0.3, owner: toast, update: (e) => { toast.alpha = e; toast.y = 96 - 10 * (1 - e); }, done: r }));
  await wait(ticker, 2.2, toast);
  await new Promise((r) => tween(ticker, { duration: 0.4, ease: ease.linear, owner: toast, update: (e) => { toast.alpha = 1 - e; }, done: r }));
  if (!toast.destroyed) toast.destroy({ children: true });
}
