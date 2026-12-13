/**
 * Nhiệt độ theo thang Réaumur: 0 là nước đá, 80 là nước sôi.
 * Thể tích tương đối, chỉ dùng để vẽ: Charles không đo ra một hệ số giãn nở.
 */
export const GASES = [
  { name: 'Không khí', soluble: false },
  { name: 'Oxy', soluble: false },
  { name: 'Nitơ', soluble: false },
  { name: 'Hydro', soluble: false },
  { name: 'Khí tan trong nước', soluble: true },
];

/** Khí tan: thêm khí thoát ra khỏi nước khi nóng (con số chỉ để minh họa) */
export const volume = (gas, r) => (gas.soluble ? 100 + 75 * (r / 80) ** 1.7 : 100 * (1 + (0.375 * r) / 80));
