/**
 * Clapeyron (1834): ghép định luật Mariotte (Boyle) với sự giãn nở của khí theo Gay-Lussac.
 * Một lượng khí xác định; V0 là thể tích ở 0 °C và áp suất p0.
 */
export const A = 267; // 1/267 ≈ hệ số giãn nở mỗi độ C (Gay-Lussac: 1/266,66)
export const P0 = 1; // atm
export const V0 = 100; // phần thể tích
/** Hằng số R = p0·V0 / 267 */
export const R = (P0 * V0) / A;

/** Bước 1: giữ áp suất p0, đun đến t °C thì V = V0(1 + t/267) */
export const volumeAtP0 = (t) => V0 * (1 + t / A);
/** Bước 2: giữ nhiệt độ t, nén từ p0 lên p. Định luật Boyle: p0·V = p·V' */
export const volume = (p, t) => (P0 * volumeAtP0(t)) / p;
/** Tỉ số Clapeyron kiểm tra: p·V' / (267 + t), đúng bằng R */
export const ratio = (p, t) => (p * volume(p, t)) / (A + t);

/** Số có dấu phẩy thập phân kiểu Việt Nam */
export const vn = (x, digits = 2) => x.toFixed(digits).replace('.', ',');
