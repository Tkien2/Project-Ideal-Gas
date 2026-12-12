/** Thứ tự các chương. Thêm chương mới: thêm một dòng ở đây. */
export const chapters = [
  { id: 'gach-dau-tien', load: () => import('./01-gach-dau-tien/chapter.js') },
];

export async function loadChapter(id) {
  const entry = chapters.find((c) => c.id === id);
  return (await entry.load()).default;
}
