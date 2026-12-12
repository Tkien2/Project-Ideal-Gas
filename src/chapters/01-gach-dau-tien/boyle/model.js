/** Vật lý thuần, không dính PixiJS. Đơn vị: cm và cmHg */
export const P0 = 76; // áp suất khí quyển
export const L0 = 60; // chiều dài cột khí ban đầu (tỉ lệ với V)
export const H_MAX = 152;

/** h: chênh lệch mực thủy ngân giữa hai nhánh */
export const pressure = (h) => P0 + h;
export const airLength = (h) => (P0 * L0) / pressure(h);
