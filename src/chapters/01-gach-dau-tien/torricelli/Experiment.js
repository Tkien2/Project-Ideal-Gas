import { Container, Graphics, Rectangle } from 'pixi.js';
import { C, INK } from '../../../art/theme.js';
import { label } from '../../../art/draw.js';
import { tween, ease } from '../../../core/tween.js';
import { createButton } from '../../../ui/Button.js';
import { createChecklist } from '../../../lab/Checklist.js';
import { createSlider } from '../../../lab/Slider.js';
import { TUBE_LEN, ATM, columnLength, pressurePa, fmt } from './model.js';

const PX = 4; // px cho mỗi cm
const X = 330; // tâm ống
const SURFACE = 600; // mực thủy ngân trong chậu (y)
const LIFT = 120; // ống được nâng cao hơn chậu bao nhiêu px trước khi úp
const RX = 424; // vị trí thước đo
const TUBE_W = 44;
const MOUTH = 12; // miệng ống nằm sâu hơn mặt thủy ngân bấy nhiêu px

/**
 * Thí nghiệm Torricelli (1643): đổ đầy ống thủy ngân, úp vào chậu, đo cột thủy ngân.
 * Ống nghiêng thì độ cao thẳng đứng không đổi, nên áp suất khí quyển mới là thứ giữ cột thủy ngân.
 */
export function createExperiment({ ticker, complete }) {
  const view = new Container();
  view.eventMode = 'static';

  // len: chiều dài cột thủy ngân dọc theo ống (cm)
  const s = { len: 0, low: 0, tilt: 0, settled: false, measured: false, flipped: false };

  /* ---- chậu thủy ngân ---- */
  const basin = new Graphics();
  basin.poly([X - 175, SURFACE, X + 175, SURFACE, X + 150, SURFACE + 58, X - 150, SURFACE + 58]).fill(0x6f7c78);
  basin.poly([X + 60, SURFACE, X + 175, SURFACE, X + 150, SURFACE + 58, X + 90, SURFACE + 58]).fill(0x3f4b48);
  basin.poly([X - 175, SURFACE, X + 175, SURFACE, X + 150, SURFACE + 58, X - 150, SURFACE + 58]).stroke(INK(5));
  basin.ellipse(X, SURFACE, 175, 17).fill(0x8a9893).ellipse(X, SURFACE, 175, 17).stroke(INK(4));
  basin.ellipse(X, SURFACE + 1, 160, 12).fill(C.mercury);
  basin.ellipse(X + 70, SURFACE + 3, 60, 4).fill({ color: C.white, alpha: 0.45 });

  /* ---- ống thủy tinh (gốc ở miệng ống) ---- */
  const tubeC = new Container();
  const tg = new Graphics();
  const thumb = new Graphics().ellipse(0, 16, 30, 14).fill(C.skin).ellipse(0, 16, 30, 14).stroke(INK(4));
  const vac = label('chân không', 17, C.parchment, { fontStyle: 'italic' });
  vac.anchor.set(1, 0.5);
  tubeC.addChild(tg, vac, thumb);
  const ripple = new Graphics().ellipse(X, SURFACE + 8, 30, 7).fill({ color: C.mercury, alpha: 0.7 }).ellipse(X, SURFACE + 8, 30, 7).stroke(INK(2));

  const drawTube = () => {
    const len = TUBE_LEN * PX;
    const r = TUBE_W / 2;
    const m = s.len * PX;
    tg.clear();
    const body = () => tg.moveTo(-r, MOUTH).lineTo(-r, -len + r).arc(0, -len + r, r, Math.PI, 0).lineTo(r, MOUTH);
    body().closePath().fill({ color: C.tealLight, alpha: 0.3 });
    if (m > 0) {
      if (m >= len - 2) body().closePath().fill(C.mercury);
      else tg.rect(-r, -m, TUBE_W, m + MOUTH).fill(C.mercury);
      tg.rect(r - 11, -Math.min(m, len - r), 11, Math.min(m, len - r) + MOUTH).fill(0x6f7471);
      if (m < len - 2) tg.moveTo(-r, -m).lineTo(r, -m).stroke(INK(3));
    }
    body().stroke(INK(5));
    tg.moveTo(-r + 8, MOUTH - 10).lineTo(-r + 8, -len + r + 8).stroke({ width: 3, color: C.white, alpha: 0.45 });
    // nhãn "chân không" nằm giữa đỉnh cột thủy ngân và đáy ống
    const gap = len - m;
    vac.visible = s.settled && gap > 26;
    vac.position.set(-r - 10, -(m + len) / 2);
    thumb.visible = s.low < 0.85 && !s.flipped;
    thumb.alpha = s.len > 0 ? 1 : 0.0;
    ripple.visible = s.low > 0.9;
  };
  const place = () => {
    tubeC.position.set(X, SURFACE - LIFT * (1 - s.low));
    tubeC.rotation = -(s.tilt * Math.PI) / 180;
    drawTube();
  };

  /* ---- thước đo và con trỏ kéo ---- */
  const rulerG = new Graphics();
  rulerG.rect(RX, SURFACE - 100 * PX, 26, 100 * PX).fill(C.parchment).rect(RX, SURFACE - 100 * PX, 26, 100 * PX).stroke(INK(4));
  for (let cm = 0; cm <= 100; cm += 5) {
    const y = SURFACE - cm * PX;
    rulerG.moveTo(RX, y).lineTo(RX + (cm % 10 === 0 ? 16 : 9), y).stroke(INK(2));
  }
  const rulerLabels = new Container();
  for (let cm = 0; cm <= 100; cm += 10) {
    const t = label(String(cm), 14, C.parchment, {}, 0);
    t.anchor.set(0, 0.5);
    t.position.set(RX + 34, SURFACE - cm * PX);
    rulerLabels.addChild(t);
  }
  const unit = label('cm', 14, C.parchmentDark, {}, 0);
  unit.position.set(RX + 34, SURFACE - 100 * PX - 30);
  rulerLabels.addChild(unit);

  const guide = new Graphics();
  const marker = new Container();
  marker.addChild(new Graphics().poly([-34, -11, 0, 0, -34, 11]).fill(C.gold).poly([-34, -11, 0, 0, -34, 11]).stroke(INK(3)));
  marker.hitArea = new Rectangle(-52, -18, 60, 36);
  marker.eventMode = 'static';
  marker.cursor = 'ns-resize';
  marker.alpha = 0.5;
  let markerCm = 50;
  let dragging = false;
  let reading = null;
  const setMarker = (cm) => {
    markerCm = Math.min(100, Math.max(0, Math.round(cm * 2) / 2));
    const y = SURFACE - markerCm * PX;
    marker.position.set(RX, y);
    guide.clear().moveTo(X + TUBE_W / 2 + 6, y).lineTo(RX - 34, y).stroke({ width: 2, color: C.rust });
    if (reading) reading.text = `Vạch đo: ${fmt(markerCm)} cm`;
  };
  marker.on('pointerdown', () => { if (s.settled) dragging = true; });
  marker.on('pointerup', () => { dragging = false; });
  marker.on('pointerupoutside', () => { dragging = false; });
  view.on('globalpointermove', (e) => {
    if (dragging) setMarker((SURFACE - view.toLocal(e.global).y) / PX);
  });

  /* ---- bảng điều khiển bên phải ---- */
  const checklist = createChecklist([
    { id: 'fill', text: 'Đổ đầy thủy ngân vào ống' },
    { id: 'flip', text: 'Úp ống vào chậu và quan sát' },
    { id: 'measure', text: 'Đo độ cao cột thủy ngân' },
    { id: 'tilt', text: 'Nghiêng ống: độ cao thẳng đứng có đổi không?' },
  ], { width: 560, title: 'Mục tiêu thí nghiệm' });
  checklist.view.position.set(640, 105);

  const controls = new Container();
  reading = label('Vạch đo: 50,0 cm', 20, C.parchment, {}, 0);
  reading.position.set(640, 390);
  const msg = label('', 19, C.goldLight, { align: 'left', wordWrap: true, wordWrapWidth: 560, lineHeight: 28 }, 0);
  msg.position.set(640, 436);
  const readTilt = label('', 17, C.parchment, { align: 'left', lineHeight: 26 }, 0);
  readTilt.position.set(980, 546);

  const btnFill = createButton('1 · Đổ thủy ngân', () => {
    btnFill.setEnabled(false);
    tween(ticker, {
      duration: 1.4, ease: ease.inOut, owner: view,
      update: (e) => { s.len = e * TUBE_LEN; place(); },
      done: () => { checklist.check('fill'); btnFlip.setEnabled(true); msg.text = 'Ngón tay bịt miệng ống. Giờ hãy úp ống vào chậu.'; },
    });
  }, { width: 250, fontSize: 20 });
  btnFill.position.set(800, 330);

  const btnFlip = createButton('2 · Úp ống vào chậu', () => {
    btnFlip.setEnabled(false);
    msg.text = '';
    s.flipped = false;
    tween(ticker, {
      duration: 0.9, ease: ease.inOut, owner: view,
      update: (e) => { s.low = e; if (e >= 0.85) s.flipped = true; place(); },
      done: () => {
        s.flipped = true;
        tween(ticker, {
          duration: 2.6, ease: (t) => t, owner: view,
          update: (_, t) => {
            const e = 1 - (1 - t) ** 3;
            s.len = ATM + (TUBE_LEN - ATM) * (1 - e) + 1.6 * Math.sin(t * 20) * (1 - t) ** 2;
            place();
          },
          done: () => {
            s.len = ATM; s.settled = true; place();
            checklist.check('flip');
            marker.alpha = 1;
            btnMeasure.setEnabled(true);
            msg.text = 'Cột thủy ngân dừng lại. Kéo con trỏ vàng ngang mặt trên của cột, rồi ghi số đo.';
          },
        });
      },
    });
  }, { width: 250, fontSize: 20 });
  btnFlip.position.set(1070, 330);
  btnFlip.setEnabled(false);

  const btnMeasure = createButton('Ghi số đo', () => {
    if (Math.abs(markerCm - ATM) > 1.5) { msg.text = 'Chưa khớp với mặt trên của cột thủy ngân. Căn lại vạch đo cho ngang đỉnh cột.'; return; }
    s.measured = true;
    btnMeasure.setEnabled(false);
    marker.eventMode = 'none';
    checklist.check('measure');
    const p = pressurePa(markerCm);
    msg.text = `h ≈ ${fmt(markerCm)} cm  →  p = ρgh = 13 600 × 9,8 × ${fmt(markerCm / 100, 3)} ≈ ${fmt(p / 1e5, 2)} × 10⁵ Pa\nBây giờ hãy thử nghiêng ống.`;
    tilt.setEnabled(true);
  }, { width: 250, fontSize: 20 });
  btnMeasure.position.set(1070, 400);
  btnMeasure.setEnabled(false);

  const tilt = createSlider({
    max: 35, step: 5, text: 'Góc nghiêng ống', unit: '°', width: 280,
    onChange: (deg) => {
      s.tilt = deg;
      if (s.settled) s.len = columnLength(deg);
      place();
      if (s.settled) {
        readTilt.text = `Độ cao thẳng đứng: ${fmt(s.len * Math.cos((deg * Math.PI) / 180), 0)} cm\nChiều dài cột thủy ngân: ${fmt(s.len, 1)} cm`;
        if (s.measured && deg >= 20) { checklist.check('tilt'); maybeFinish(); }
      }
    },
  });
  tilt.view.position.set(650, 590);
  tilt.setEnabled(false);
  controls.addChild(btnFill, btnFlip, reading, btnMeasure, msg, tilt.view, readTilt);

  /* ---- câu hỏi chốt ---- */
  const question = new Container();
  question.visible = false;
  const ask = label('Điều gì giữ cột thủy ngân đứng yên ở khoảng 76 cm?', 23, C.parchment, { wordWrap: true, wordWrapWidth: 560 });
  ask.position.set(920, 310);
  const feedback = label('', 18, C.goldLight, { wordWrap: true, wordWrapWidth: 560, lineHeight: 26 });
  feedback.position.set(920, 600);
  question.addChild(ask, feedback);
  const options = [
    ['Tự nhiên không cho khoảng trống xuất hiện', 'Nếu vậy thủy ngân phải lấp đầy cả ống. Nhưng phía trên vẫn là khoảng trống, và cột vẫn dừng ở 76 cm.'],
    ['Sức nặng của khí quyển đè lên mặt thủy ngân trong chậu', null],
    ['Thủy ngân dính vào thành ống', 'Nghiêng ống thì thành ống tiếp xúc nhiều hơn, nhưng độ cao thẳng đứng vẫn là 76 cm. Chưa phải do thành ống.'],
  ];
  options.forEach(([text, wrong], i) => {
    const b = createButton(text, () => (wrong ? (feedback.text = wrong) : complete()), { width: 580, height: 56, fontSize: 18 });
    b.position.set(920, 390 + i * 76);
    question.addChild(b);
  });

  const maybeFinish = () => {
    if (!checklist.allDone) return;
    tween(ticker, {
      duration: 1.2, ease: (t) => t, owner: view,
      done: () => { controls.visible = false; question.visible = true; },
    });
  };

  view.addChild(basin, tubeC, ripple, rulerG, rulerLabels, guide, marker, checklist.view, controls, question);
  setMarker(50);
  place();
  return { view };
}
