import { Container, Graphics } from 'pixi.js';
import { C, INK } from '../art/theme.js';
import { createPanel, label } from '../art/draw.js';
import { createButton } from '../ui/Button.js';
import { W } from '../core/layout.js';
import { createStartScene } from './StartScene.js';

/* ====== SỬA TÊN Ở ĐÂY ====== */
const TEAM = '12C2';
const MEMBERS = [
  ['Phạm Đình Minh', 'Hỗ trợ làm game'],
  ['Phạm Thanh Phương', 'Soạn kịch bản, tìm tư liệu'],
  ['Trần Trung Kiên', 'Làm game'],
  ['Suno AI', 'Soạn nhạc'],
];
/* =========================== */

export function createCreditScene(game) {
  const view = new Container();

  const panel = createPanel(820, 530);
  panel.position.set((W - 820) / 2, 50);

  const title = label('Thành viên thực hiện', 44, C.woodDark, { fontWeight: 'bold' });
  title.position.set(410, 58);
  const team = label(TEAM, 24, C.tealDark, { fontStyle: 'italic', fontWeight: 'bold' });
  team.position.set(410, 110);
  const line = new Graphics().moveTo(60, 142).lineTo(760, 142).stroke(INK(3));
  panel.addChild(title, team, line);

  // Nhiều người thì các dòng tự xích lại gần nhau
  const gap = Math.min(62, 340 / MEMBERS.length);
  MEMBERS.forEach(([name, role], i) => {
    const y = 180 + i * gap;
    const n = label(name, 26, C.ink, { fontWeight: 'bold' }, 0);
    n.position.set(80, y - 18);
    const r = label(role, 22, C.woodDark, { fontStyle: 'italic' }, 0);
    r.position.set(500, y - 15);
    panel.addChild(n, r);
  });

  const back = createButton('Quay lại', () => game.goTo(createStartScene), { width: 240, height: 60, fontSize: 24 });
  back.position.set(W / 2, 645);

  view.addChild(panel, back);
  return { view, notebook: false };
}