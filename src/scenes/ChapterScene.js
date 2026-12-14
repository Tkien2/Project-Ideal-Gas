import { Container } from 'pixi.js';
import { C } from '../art/theme.js';
import { createPanel, label } from '../art/draw.js';
import { showDialogue } from '../ui/DialogueBox.js';
import { showTitleCard } from '../ui/TitleCard.js';
import { showToast } from '../ui/Toast.js';
import { createIllustrationLayer } from '../ui/IllustrationLayer.js';
import { loadExperiment } from '../core/loadExperiment.js';
import { chapters, loadChapter } from '../chapters/index.js';
import { createStartScene } from './StartScene.js';

/**
 * Khung chung của mọi chương. Mỗi chương gồm nhiều mục (section); mỗi mục chạy theo thứ tự:
 *   thẻ tiêu đề → lời dẫn (có ảnh minh họa) → thí nghiệm → ghi sổ tay → lời kết
 * Hết chương: thẻ kết chương, rồi sang chương kế (hoặc về màn đầu).
 */
export function createChapterScene(game, chapter) {
  const view = new Container();
  const art = createIllustrationLayer(game.ticker);
  const lab = new Container();

  const header = createPanel(640, 70);
  header.position.set(20, 15);
  const title = label('', 21, C.woodDark, { fontWeight: 'bold' }, 0);
  title.position.set(16, 6);
  const goal = label('', 16, C.ink, {}, 0);
  goal.position.set(16, 38);
  header.addChild(title, goal);
  view.addChild(art.view, lab, header);

  const onLine = (line) => { if (line.show) art.show(line.show); };

  const playSection = async (section, sectionIndex) => {
    game.state.setCheckpoint(chapter.id, sectionIndex);
    title.text = `${section.card.title} · ${section.card.kicker.split('·').pop().trim()}`;
    goal.text = `Mục tiêu: ${section.objective}`;
    header.visible = false;
    await showTitleCard(view, game.ticker, section.card);

    header.visible = true;
    await showDialogue(view, game.ticker, section.intro, { onLine });

    art.hide();
    await loadExperiment(lab, section.experiment, { ticker: game.ticker });
    lab.removeChildren().forEach((c) => c.destroy({ children: true }));

    art.show(section.scene);
    for (const note of section.notes) game.state.addNote(note);
    showToast(view, game.ticker, `Đã thêm vào sổ tay: ${section.notes[0].title}`);
    await showDialogue(view, game.ticker, section.outro, { onLine });
  };

  const run = async () => {
    const checkpoint = game.state.checkpoint;
    const startIndex = checkpoint?.chapterId === chapter.id
      ? Math.min(Math.max(Number(checkpoint.sectionIndex) || 0, 0), chapter.sections.length - 1)
      : 0;
    for (let i = startIndex; i < chapter.sections.length; i++) {
      await playSection(chapter.sections[i], i);
    }
    game.state.completeChapter(chapter.id);
    art.hide();
    header.visible = false;
    await showTitleCard(view, game.ticker, chapter.endCard);

    const next = chapters[chapters.findIndex((c) => c.id === chapter.id) + 1];
    if (next) game.goTo(createChapterScene, await loadChapter(next.id));
    else game.goTo(createStartScene);
  };
  // chờ màn được gắn xong rồi mới chạy
  queueMicrotask(run);

  return { view };
}
