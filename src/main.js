import { createGame } from './core/game.js';
import { createStartScene } from './scenes/StartScene.js';
import { createIntroScene } from './scenes/IntroScene.js';
import { checkFullscreen } from './fullscreen.js';
(async () => {
  const game = await createGame();
  await checkFullscreen(game.app.canvas)
  window.game = game; // tiện thử trong console, ví dụ game.state.reset()
  game.goTo(createIntroScene);
})();
localStorage.clear()
