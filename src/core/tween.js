/** Hàm làm mượt chuyển động: nhận t trong [0,1], trả về giá trị đã làm mượt */
export const ease = {
  linear: (t) => t,
  out: (t) => 1 - (1 - t) ** 3,
  inOut: (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2),
};

/**
 * Chạy một chuyển động theo thời gian.
 * tween(ticker, { duration: 0.8, ease: ease.out, update: (e) => ..., done: () => ..., owner: view })
 * Nếu owner bị huỷ giữa chừng thì chuyển động tự dừng. Trả về hàm huỷ.
 */
export function tween(ticker, { duration = 0.5, ease: fn = ease.out, update, done, owner }) {
  let t = 0;
  const step = (tk) => {
    if (owner?.destroyed) { ticker.remove(step); return; }
    t = Math.min(1, t + tk.deltaTime / 60 / duration);
    update?.(fn(t), t);
    if (t >= 1) { ticker.remove(step); done?.(); }
  };
  ticker.add(step);
  return () => ticker.remove(step);
}

/** Chờ một khoảng thời gian (giây), dừng nếu owner bị huỷ. */
export function wait(ticker, seconds, owner) {
  return new Promise((resolve) => tween(ticker, { duration: seconds, ease: ease.linear, owner, done: resolve }));
}
