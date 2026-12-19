/**
 * Số đo giãn nở của không khí chính xác hơn của Regnault (và Magnus): 0,003665 mỗi độ.
 * V0 = 100 phần ở 0 °C, áp suất không đổi. Nhiệt độ đo bằng nhiệt kế không khí.
 */
export const ALPHA = 0.003665;
export const V0 = 100;
export const TEMPS = [0, 50, 100];
export const volume = (t) => V0 * (1 + ALPHA * t);

/** Tỉ số V / T′ với T′ = t + a, a là số độ dời gốc xuống dưới 0 °C; null nếu T′ = 0 */
export const ratios = (a) => TEMPS.map((t) => (t + a > 0 ? volume(t) / (t + a) : null));
/** Độ lệch tương đối giữa tỉ số lớn nhất và nhỏ nhất */
export function spread(a) {
  const r = ratios(a);
  if (r.some((x) => x === null)) return Infinity;
  return (Math.max(...r) - Math.min(...r)) / Math.min(...r);
}
/** Chấp nhận gốc khi ba tỉ số lệch nhau dưới 0,15% (a = 272 đến 274) */
export const TOLERANCE = 0.0015;

export const vn = (x, digits = 2) => x.toFixed(digits).replace('.', ',');
