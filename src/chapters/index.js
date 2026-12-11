/** Thứ tự các chương. Thêm chương mới: thêm một dòng ở đây. */
// Đây KHÔNG phải là trình tự kể chuyện chính thức!
// File kịch bản chính thức sẽ được bàn sau
export const chapters = [
  { id: 'boyle', load: () => import('./01-boyle/chapter.js') },
];

export async function loadChapter(id) {
  const entry = chapters.find((c) => c.id === id);
  return (await entry.load()).default;
}
