/** Tiến độ người chơi, tự lưu vào localStorage */
const KEY = 'khi-ly-tuong';

export function createStore() {
  let data = { notes: [], done: [] };
  try { data = { ...data, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { /* chưa có bản lưu */ }
  const listeners = new Set();
  const commit = () => {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* trình duyệt chặn lưu */ }
    listeners.forEach((fn) => fn());
  };
  return {
    get notes() { return data.notes; },
    get done() { return data.done; },
    addNote(note) {
      if (data.notes.some((n) => n.id === note.id)) return;
      data.notes.push(note);
      commit();
    },
    completeChapter(id) {
      if (!data.done.includes(id)) data.done.push(id);
      commit();
    },
    reset() { data = { notes: [], done: [] }; commit(); },
    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
  };
}
