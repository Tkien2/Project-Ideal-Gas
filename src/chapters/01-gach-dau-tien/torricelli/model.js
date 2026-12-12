/** Vật lý của thí nghiệm Torricelli, không dính PixiJS. Đơn vị: cm, Pa */
export const TUBE_LEN = 95; // chiều dài ống (cm)
export const ATM = 76; // chiều cao cột thủy ngân cân bằng với khí quyển (cm)
export const RHO = 13600; // khối lượng riêng thủy ngân (kg/m³)
export const G = 9.8;

/** Chiều dài cột thủy ngân dọc theo ống khi ống nghiêng một góc (độ). Độ cao thẳng đứng luôn là ATM. */
export const columnLength = (tiltDeg) => Math.min(TUBE_LEN, ATM / Math.cos((tiltDeg * Math.PI) / 180));

/** p = ρgh, h tính bằng cm */
export const pressurePa = (hCm) => RHO * G * (hCm / 100);

export const fmt = (n, digits = 1) => n.toFixed(digits).replace('.', ',');
