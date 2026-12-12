# Important Notice
Đây chưa phải là sản phẩm chính thức. Sản phẩm hiện tại không ổn định!
# Hướng dẫn nội bộ
## Cơ bản
`const game = await createGame()`: Thường được đặt tên là `g` cho tên đối số
**Chuyển cảnh**: sử dụng `game.goTo()`. Đối số nhận function load cảnh.
## Cấu trúc một chương

```
chapters/
├── index.js                      # thứ tự các chương
└── 01-gach-dau-tien/
    ├── chapter.js                # { id, title, sections: [...], endCard }
    ├── torricelli/               # mỗi nhà khoa học = một "mục" (section)
    │   ├── section.js            # card, scene, objective, intro, experiment, outro, notes
    │   ├── story.js              # lời thoại (dữ liệu thuần)
    │   ├── model.js              # công thức vật lý, không dính PixiJS
    │   └── Experiment.js         # hình ảnh và tương tác
    └── boyle/ ...
```

Một mục chạy theo thứ tự: thẻ tiêu đề → lời dẫn (có ảnh minh họa) → thí nghiệm → ghi sổ tay → lời kết.

## Lời thoại

```js
{ text: 'Câu của người dẫn chuyện' }
{ speaker: 'Boyle', portrait: 'boyle', text: '...', show: 'boyle-lab' }
```
- `portrait`: id trong `art/portraits.js` (boyle, charles, clapeyron, torricelli), hiện khung chân dung nhỏ.
- `show`: id ảnh minh họa trong `art/illustrations.js`, ảnh nền đổi khi câu này hiện ra.

## Các hàm

| Hàm | File | Cách gọi |
|---|---|---|
| Chuyển màn | core/game.js | `game.goTo(createScene, params)` |
| Hộp thoại | ui/DialogueBox.js | `await showDialogue(view, game.ticker, lines, { onLine })` |
| Thẻ tiêu đề | ui/TitleCard.js | `await showTitleCard(view, game.ticker, { kicker, title, subtitle })` |
| Ảnh minh họa | ui/IllustrationLayer.js | `art = createIllustrationLayer(game.ticker); art.show('id'); art.hide()` |
| Thông báo nhỏ | ui/Toast.js | `showToast(view, game.ticker, 'Đã thêm vào sổ tay')` |
| Chạy thí nghiệm | core/loadExperiment.js | `await loadExperiment(view, createExperiment, { ticker })` |
| Chuyển động | core/tween.js | `tween(ticker, { duration, ease, update, done, owner })`, `await wait(ticker, 1)` |
| Thêm ghi chú | core/store.js | `game.state.addNote({ id, title, text })` |
| Nút | ui/Button.js | `b = createButton(text, onPress, { width })`, `b.setEnabled(false)`, `b.setText('...')` |
| Thanh kéo | lab/Slider.js | `createSlider({ min, max, step, text, unit, onChange, onRelease })`, `.setEnabled(on)` |
| Danh sách mục tiêu | lab/Checklist.js | `list = createChecklist([{ id, text }])`, `list.check(id)`, `list.allDone` |
| Bảng số liệu | lab/DataTable.js | `createDataTable({ columns }).addRow([...])` |
| Đồ thị | lab/Graph.js | `createGraph({ xLabel, yLabel, xMax, yMax }).addPoint(x, y)` |
| Khung giấy, chữ | art/draw.js | `createPanel(w, h)`, `label(text, size, color)` |

`createSlider`, `createDataTable`, `createGraph`, `createChecklist` trả về object; gắn `.view` vào màn.

## Thí nghiệm

`createExperiment({ ticker, complete })` trả về `{ view, destroy? }`. Gọi `complete()` khi người chơi đạt mục tiêu.
Thí nghiệm không tự ghi sổ tay: `ChapterScene` thêm các `notes` của mục sau khi `complete()`.

## Thêm ảnh minh họa
Viết hàm trả về `Container` 1280x720 trong `art/illustrations.js`, thêm vào bảng `illustrations` ở cuối file. Có sẵn `backdrop()` (phòng mờ phía sau), `table()`, `lightShaft()`, `frame()`.

## Thêm mục / chương mới
1. Chép thư mục `torricelli/` thành thư mục mới, sửa `section.js`, `story.js`, `model.js`, `Experiment.js`.
2. Thêm vào mảng `sections` trong `chapter.js` (chương mới: chép cả thư mục chương, thêm một dòng vào `chapters/index.js`).

Chơi lại từ đầu: gõ `game.state.reset()` trong console.