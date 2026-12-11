import { Container } from 'pixi.js';
import { C } from '../art/theme.js';
import { createPanel, label } from '../art/draw.js';
import { showDialogue } from '../ui/DialogueBox.js';
import { loadExperiment } from '../core/loadExperiment.js';
import { chapters, loadChapter } from '../chapters/index.js';
import { createStartScene } from './StartScene.js';

/** Khung chung của mọi chương: lời dẫn → thí nghiệm → ghi sổ → kết chương */
export function createChapterScene(game, chapter) {
  const view = new Container();

  const header = createPanel(640, 70);
  header.position.set(20, 15);
  const title = label(chapter.title, 21, C.woodDark, { fontWeight: 'bold' }, 0);
  title.position.set(16, 6);
  const goal = label(`Mục tiêu: ${chapter.objective}`, 16, C.ink, {}, 0);
  goal.position.set(16, 38);
  header.addChild(title, goal);
  const lab = new Container();
  view.addChild(lab, header);

  const run = async () => {
    await showDialogue(view, game.ticker, chapter.intro);
    await loadExperiment(lab, chapter.experiment, { ticker: game.ticker });
    game.state.addNote(chapter.note);
    await showDialogue(view, game.ticker, chapter.outro);
    game.state.completeChapter(chapter.id);

    const index = chapters.findIndex((c) => c.id === chapter.id);
    const next = chapters[index + 1];
    if (next) game.goTo(createChapterScene, await loadChapter(next.id));
    else game.goTo(createStartScene);
  };
  // chờ màn được gắn xong rồi mới chạy
  queueMicrotask(run);

  return { view };
}
