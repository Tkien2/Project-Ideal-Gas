import { Container,Assets,Sprite } from 'pixi.js';
import { createChapterScene } from './ChapterScene';
import { createStartScene } from './StartScene';
import { createButton } from '../ui/Button';
import { W, H } from '../core/layout'
export async function createIntroScene(game){
    const view = new Container()
    const texture = await Assets.load({
        src: './asset/video/trailer.mp4',
        data: {
            autoPlay: false,
            muted: false,
            playsinline: true
        }
    });
    const video = new Sprite(texture);
    video.width = W;
    video.height = H;
    const videoElement = texture.source.resource;
    const button = createButton("Bỏ qua", ()=>{
        videoElement.muted = true
        view.removeChild(video)
        game.goTo(createStartScene)
    }, {width: 150})
    button.x = W - 100
    button.y = 50
    videoElement.addEventListener('ended', () => {
        game.goTo(createStartScene)
    });
    function addVideo(){
        view.addChild(video)
        view.addChild(button)
        videoElement.play()
    }
    const playBtnWidth = 280
    const playButton = createButton("Khởi động trò chơi", addVideo, {width: playBtnWidth})
    playButton.x = W/2
    playButton.y = H/2
    view.addChild(playButton)
    return {view: view, notebook: false}
}