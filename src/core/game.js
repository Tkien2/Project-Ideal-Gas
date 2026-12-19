import { Application, Container, Graphics, Texture, TilingSprite } from 'pixi.js';
import { C } from '../art/theme.js';
import { W, H } from './layout.js';
import { createStore } from './store.js';
import { createNotebook } from '../ui/Notebook.js';
import { createReference } from '../ui/Reference.js';

function drawWall() {
  const g = new Graphics();
  // Vẽ rộng hơn khung thiết kế để phủ kín mọi tỉ lệ màn hình
  g.rect(-1200, -900, W + 2400, H + 1800).fill(C.wall);
  for (let x = -1200; x < W + 1200; x += 96) {
    g.rect(x, -900, 40, H + 1800).fill({ color: C.wallDark, alpha: 0.55 });
    g.moveTo(x, -900).lineTo(x, H + 900).stroke({ width: 2, color: C.ink, alpha: 0.35 });
  }
  return g;
}

/** Vân giấy: nhiễu hạt lặp lại phủ toàn màn hình */
function createGrain() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(size, size);
  for (let i = 0; i < img.data.length; i += 4) {
    const light = Math.random() > 0.5;
    img.data[i] = light ? 255 : 30;
    img.data[i + 1] = light ? 236 : 18;
    img.data[i + 2] = light ? 190 : 8;
    img.data[i + 3] = Math.random() * 34;
  }
  ctx.putImageData(img, 0, 0);
  return Texture.from(canvas);
}

async function loadFonts() {
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400;1,700&display=swap';
  const loaded = new Promise((resolve) => { link.onload = link.onerror = resolve; });
  document.head.appendChild(link);
  const all = loaded.then(() => Promise.all(
    ['400', '700', 'italic 400', 'italic 700'].map((v) => document.fonts.load(`${v} 20px "Playfair Display"`, 'Khí Lý Tưởng')),
  ));
  // Không có mạng thì dùng font dự phòng sau 2.5 giây
  await Promise.race([all.catch(() => {}), new Promise((r) => setTimeout(r, 2500))]);
}

/**
 * Khởi tạo game. Mỗi màn là một hàm: (game, params) => ({ view, destroy?, notebook? })
 * Chuyển màn: game.goTo(createScene, params)
 */
export async function createGame() {
  document.body.style.margin = '0';
  document.body.style.overflow = 'hidden';
  const app = new Application();
  await app.init({
    resizeTo: window, background: 0x000000, // phần ngoài khung 16:9 để đen antialias: true,
    resolution: window.devicePixelRatio || 1, autoDensity: true,
  });
  document.body.appendChild(app.canvas);
  await loadFonts();

  const stageBox = new Container(); // khung 1280x720
  const sceneLayer = new Container();
  const state = createStore();
  const notebook = createNotebook(state);
  const reference = createReference();
  const grain = new TilingSprite({ texture: createGrain(), width: W, height: H });
  grain.eventMode = 'none';
  // cắt mọi thứ vượt ngoài khung 1280x720 (tường, ảnh phóng to, bóng đổ) để tỉ lệ cố định 16:9
  const frameMask = new Graphics().rect(0, 0, W, H).fill(0xffffff);
  stageBox.addChild(drawWall(), sceneLayer, notebook, reference, grain, frameMask);
  stageBox.mask = frameMask;
  app.stage.addChild(stageBox);

  const resize = () => {
    const { width, height } = app.screen;
    const s = Math.min(width / W, height / H);
    stageBox.scale.set(s);
    stageBox.position.set((width - W * s) / 2, (height - H * s) / 2);
  };
  resize();
  app.renderer.on('resize', resize);

  let current = null;
  const game = {
    app,
    state,
    ticker: app.ticker,
    async goTo(createScene, params) {
      current?.destroy?.();
      current?.view.destroy({ children: true });
      current = await createScene(game, params);
      sceneLayer.addChild(current.view);
      notebook.visible = current.notebook !== false;
      reference.visible = notebook.visible;
    },
  };
  return game;
}
