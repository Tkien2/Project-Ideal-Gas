import { Container } from 'pixi.js';
import { C } from '../art/theme.js';
import { createPanel, label } from '../art/draw.js';

/** Bảng số liệu. table.addRow([1, 2, 3]) */
export function createDataTable({ columns, width = 330, maxRows = 7 }) {
  const rowH = 30;
  const view = createPanel(width, rowH * (maxRows + 1) + 16);
  const body = new Container();
  const colW = width / columns.length;
  const cell = (text, col, row, bold) => {
    const t = label(String(text), 17, C.ink, bold ? { fontWeight: 'bold' } : {});
    t.position.set(colW * (col + 0.5), 22 + row * rowH);
    return t;
  };
  columns.forEach((name, i) => view.addChild(cell(name, i, 0, true)));
  view.addChild(body);

  const rows = [];
  const addRow = (values) => {
    rows.push(values);
    body.removeChildren().forEach((c) => c.destroy());
    rows.slice(-maxRows).forEach((r, y) => r.forEach((v, x) => body.addChild(cell(v, x, y + 1))));
  };
  return { view, addRow, rows };
}
