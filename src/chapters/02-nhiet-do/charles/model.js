/**
 * Nhiệt độ theo thang Réaumur: 0 là nước đá, 80 là nước sôi.
 * Thể tích tương đối, chỉ dùng để vẽ: Charles không đo ra một hệ số giãn nở.
 */
export const GASES = ['Không khí', 'Oxy', 'Nitơ', 'Hydro', 'Khí carbonic'];
export const volume = (r) => 1 + (0.375 * r) / 80;