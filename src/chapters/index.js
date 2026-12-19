/** Thứ tự các chương. Thêm chương mới: thêm một dòng ở đây. */
export const chapters = [
  { id: 'gach-dau-tien', load: () => import('./01-gach-dau-tien/chapter.js') },
  { id: 'nhiet-do', load: () => import('./02-nhiet-do/chapter.js') },
  { id: 'phuong-trinh', load: () => import('./03-phuong-trinh/chapter.js') },
];

export async function loadChapter(id) {
  const entry = chapters.find((c) => c.id === id);
  return (await entry.load()).default;
}
