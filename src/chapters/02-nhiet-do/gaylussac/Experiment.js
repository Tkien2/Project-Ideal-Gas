import { Container, Graphics } from 'pixi.js';
import { C, INK } from '../../../art/theme.js';
import { label, createPanel } from '../../../art/draw.js';
import { createButton } from '../../../ui/Button.js';
import { tween, ease } from '../../../core/tween.js';
import { createExtrapolation } from '../../../lab/Extrapolation.js';
import { V0, V100, FILL, GASES, AMMONIA, REQUIRED } from './model.js';

const CX = 300, CY = 390, R = 115;
const STEPS = ['1 · Đun trong nước sôi', '2 · Khóa van, ngâm nước đá', '3 · Mở van dưới thủy ngân'];

export function createExperiment({ ticker, complete }) {
  const view = new Container();
  const lab = new Container();
  view.addChild(lab);
  const g = new Graphics();
  lab.addChild(g);
  const s = { step: 0, fill: 0, gas: null, busy: false, clock: 0 };
  const done = new Set();

  const draw = () => {
    g.clear();
    if (s.step) g.rect(130, 255, 340, 345).fill(s.step === 1 ? 0x4f827c : 0x8fb4b8);
    g.moveTo(130, 225).lineTo(130, 600).lineTo(470, 600).lineTo(470, 225).stroke(INK(5));
    if (s.step >= 2) {
      for (const [x, y] of [[140, 265], [420, 270], [150, 470], [415, 450]]) {
        g.roundRect(x, y, 32, 26, 5).fill(C.white).roundRect(x, y, 32, 26, 5).stroke(INK(2));
      }
    }
    // cổ bình quay xuống; ở bước 3 miệng cổ nhúng trong chén thủy ngân
    g.rect(CX - 14, CY + R - 6, 28, 80).fill(C.tealLight).rect(CX - 14, CY + R - 6, 28, 80).stroke(INK(4));
    g.circle(CX, CY, R).fill(0xc9cdb4);
    if (s.fill > 0) {
      const h = s.fill * 2 * R;
      for (let y = 0; y < h; y += 2) {
        const dy = R - y;
        const half = Math.sqrt(Math.max(0, R * R - dy * dy));
        g.rect(CX - half, CY + dy - 2, half * 2, 2.5).fill(C.mercury);
      }
      g.rect(CX - 11, CY + R - 6, 22, 78).fill(C.mercury);
    }
    g.circle(CX, CY, R).stroke(INK(5));
    g.moveTo(CX - 76, CY - 45).quadraticCurveTo(CX - 40, CY - 105, CX + 20, CY - 95).stroke({ width: 5, color: C.white, alpha: 0.6 });
    g.roundRect(CX - 26, CY + R + 18, 52, 16, 6).fill(C.gold).roundRect(CX - 26, CY + R + 18, 52, 16, 6).stroke(INK(3));
    if (s.step === 3) {
      const cup = [CX - 80, 562, CX + 80, 562, CX + 66, 596, CX - 66, 596];
      g.poly(cup).fill(C.mercury).poly(cup).stroke(INK(4));
    }
    if (s.step === 1) {
      for (let i = 0; i < 9; i++) g.circle(150 + i * 37, 590 - ((s.clock * 70 + i * 53) % 320), 4 + (i % 3)).stroke({ width: 2, color: C.white });
      for (const x of [220, 300, 380]) {
        const f = 14 + Math.sin(s.clock * 9 + x) * 3;
        g.ellipse(x, 640 - f / 2, 12, f + 8).fill(C.goldLight).ellipse(x, 640 - f / 2, 12, f + 8).stroke(INK(3));
      }
    }
  };

  const msg = label('Chọn một chất khí để nạp vào bình (bình đã được sấy khô).', 19, C.parchment,
    { align: 'left', wordWrap: true, wordWrapWidth: 640, lineHeight: 28 }, 0);
  msg.position.set(560, 112);
  lab.addChild(msg);

  const gasButtons = GASES.map((name, i) => {
    const b = createButton(name, () => {
      s.gas = name; s.step = 0; s.fill = 0;
      msg.text = `Đã nạp: ${name}. Làm lần lượt ba bước.`;
      refresh();
    }, { width: 310, height: 46, fontSize: 17 });
    b.position.set(715 + (i % 2) * 330, 225 + Math.floor(i / 2) * 60);
    lab.addChild(b);
    return b;
  });

  const stepButtons = STEPS.map((text, i) => {
    const b = createButton(text, () => run(i), { width: 310, height: 46, fontSize: 17 });
    b.position.set(715, 425 + i * 60);
    lab.addChild(b);
    return b;
  });

  const tableView = createPanel(320, 190);
  tableView.position.set(885, 400);
  const table = label('Thể tích (0 °C → 100 °C)', 16, C.ink, { align: 'left', lineHeight: 28 }, 0);
  table.position.set(16, 10);
  tableView.addChild(table);
  lab.addChild(tableView);

  const plot = createButton('Vẽ đồ thị V – t', () => {
    lab.visible = false;
    view.addChild(createExtrapolation({
      ticker, yLabel: 'V (phần)', yMax: 160, onSolved: complete,
      points: [{ t: 0, y: V0 }, { t: 100, y: V100 }],
    }));
  }, { width: 270, fontSize: 20 });
  plot.position.set(1045, 645);
  lab.addChild(plot);

  const ready = () => done.size >= REQUIRED && done.has(AMMONIA);
  function refresh() {
    gasButtons.forEach((b) => b.setEnabled(!s.busy));
    stepButtons.forEach((b, i) => b.setEnabled(!s.busy && s.gas !== null && i === s.step));
    plot.setEnabled(!s.busy && ready());
  }

  function run(i) {
    s.busy = true;
    s.step = i + 1;
    refresh();
    tween(ticker, {
      duration: i === 2 ? 2.2 : 1.6, ease: ease.inOut, owner: view,
      update: (e) => { if (i === 2) s.fill = FILL * e; },
      done: () => {
        s.busy = false;
        msg.text = [
          'Khí nở ra, phần thừa thoát khỏi miệng bình. Trong bình còn đúng một bình khí ở 100 °C.',
          'Van đã khóa. Khí lạnh về 0 °C, áp suất bên trong giảm xuống.',
          'Thủy ngân dâng vào chiếm khoảng 27% bình. Khí còn 72,7% bình ở 0 °C, so với 100% ở 100 °C: tức 100 phần nở thành 137,5 phần.',
        ][i];
        if (i === 2) {
          done.add(s.gas);
          table.text = ['Thể tích (0 °C → 100 °C)', ...[...done].map((n) => `${n.split(' (')[0]}: 100 → 137,5`)].join('\n');
          if (ready()) msg.text += '\nĐủ số liệu rồi, hãy vẽ đồ thị.';
        }
        refresh();
      },
    });
  }

  const tick = (tk) => { s.clock += tk.deltaTime / 60; if (lab.visible) draw(); };
  ticker.add(tick);
  refresh();
  draw();
  return { view, destroy: () => ticker.remove(tick) };
}
