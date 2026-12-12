import { Container } from 'pixi.js';
import { illustrations } from '../art/illustrations.js';
import { W, H } from '../core/layout.js';

/**
 * Lớp ảnh nền của truyện. Chuyển ảnh có hiệu ứng mờ dần, ảnh phóng to rất chậm.
 *   const art = createIllustrationLayer(game.ticker);
 *   art.show('torricelli-study');   // đổi ảnh
 *   art.hide();                     // ẩn ảnh (khi vào thí nghiệm)
 */
export function createIllustrationLayer(ticker) {
  const view = new Container();
  let current = null;
  const fading = []; // { node, dir }

  const update = (tk) => {
    const dt = tk.deltaTime / 60;
    if (current) {
      current.age += dt;
      current.node.scale.set(1 + Math.min(current.age, 14) * 0.003);
    }
    for (let i = fading.length - 1; i >= 0; i--) {
      const f = fading[i];
      f.node.alpha = Math.min(1, Math.max(0, f.node.alpha + f.dir * dt * 2.2));
      if (f.dir > 0 && f.node.alpha >= 1) fading.splice(i, 1);
      if (f.dir < 0 && f.node.alpha <= 0) { fading.splice(i, 1); f.node.destroy({ children: true }); }
    }
  };
  ticker.add(update);
  view.on('destroyed', () => ticker.remove(update));

  const fadeOutCurrent = () => {
    if (!current) return;
    const old = current.node;
    for (let i = fading.length - 1; i >= 0; i--) if (fading[i].node === old) fading.splice(i, 1);
    fading.push({ node: old, dir: -1 });
    current = null;
  };

  return {
    view,
    get currentId() { return current?.id ?? null; },
    show(id) {
      if (current?.id === id) return;
      const make = illustrations[id];
      if (!make) throw new Error(`Không có ảnh minh họa "${id}"`);
      fadeOutCurrent();
      const node = new Container();
      node.pivot.set(W / 2, H / 2);
      node.position.set(W / 2, H / 2);
      node.addChild(make());
      node.alpha = 0;
      view.addChild(node);
      current = { id, node, age: 0 };
      fading.push({ node, dir: 1 });
    },
    hide: fadeOutCurrent,
  };
}
