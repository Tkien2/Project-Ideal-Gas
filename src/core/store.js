/** Tiến độ người chơi, tự lưu vào localStorage */
const appScope = window.location.pathname.split('/').filter(Boolean)[0] || 'root';
const KEY = `khi-ly-tuong:${appScope}`;

export function createStore() {
  let data = { notes: [], done: [], checkpoint: null };
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved && typeof saved === 'object') {
      data = {
        notes: Array.isArray(saved.notes) ? saved.notes : [],
        done: Array.isArray(saved.done) ? saved.done : [],
        checkpoint: saved.checkpoint
          && typeof saved.checkpoint.chapterId === 'string'
          && Number.isInteger(saved.checkpoint.sectionIndex)
          ? saved.checkpoint
          : null,
      };
    }
  } catch { /* chưa có bản lưu */ }
  const listeners = new Set();
  const commit = () => {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* trình duyệt chặn lưu */ }
    listeners.forEach((fn) => fn());
  };
  return {
    get notes() { return data.notes; },
    get done() { return data.done; },
    get checkpoint() { return data.checkpoint; },
    addNote(note) {
      if (data.notes.some((n) => n.id === note.id)) return;
      data.notes.push(note);
      commit();
    },
    clearNotes() {
      if (data.notes.length === 0) return;
      data.notes = [];
      commit();
    },
    completeChapter(id) {
      if (!data.done.includes(id)) data.done.push(id);
      data.checkpoint = null;
      commit();
    },
    setCheckpoint(chapterId, sectionIndex) {
      data.checkpoint = { chapterId, sectionIndex };
      commit();
    },
    clearCheckpoint() {
      data.checkpoint = null;
      commit();
    },
    reset() { data = { notes: [], done: [], checkpoint: null }; commit(); },
    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
  };
}
