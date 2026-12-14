import { createGame } from './core/game.js';
import { createStartScene } from './scenes/StartScene.js';
import { createIntroScene } from './scenes/IntroScene.js';
import { createChapterScene } from './scenes/ChapterScene.js';
import { chapters, loadChapter } from './chapters/index.js';
import { checkFullscreen } from './fullscreen.js';
(async () => {
  const game = await createGame();
  await checkFullscreen(game.app.canvas)
  window.game = game; // tiện thử trong console, ví dụ game.state.reset()
  const checkpoint = game.state.checkpoint;
  if (checkpoint && chapters.some((chapter) => chapter.id === checkpoint.chapterId)) {
    const chapter = await loadChapter(checkpoint.chapterId);
    await game.goTo(createChapterScene, chapter);
  } else {
    await game.goTo(createIntroScene);
  }
})();
localStorage.clear()
