import { createGame } from './core/game.js';
import { createStartScene } from './scenes/StartScene.js';
import { createIntroScene } from './scenes/IntroScene.js';
(async () => {
  const game = await createGame();
  window.game = game; // tiện thử trong console, ví dụ game.state.reset()
  game.goTo(createIntroScene);
})();
localStorage.clear()
