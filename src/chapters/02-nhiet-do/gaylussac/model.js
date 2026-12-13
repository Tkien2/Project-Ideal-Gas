/** Gay-Lussac (1802): 100 phần khí ở 0 °C nở thành 137,50 phần ở 100 °C */
export const V0 = 100;
export const V100 = 137.5;
/** Phần bình bị thủy ngân chiếm sau khi làm lạnh từ 100 °C về 0 °C */
export const FILL = 1 - V0 / V100;
export const AMMONIA = 'Amoniac (tan trong nước)';
export const GASES = ['Không khí', 'Oxy', 'Hydro', 'Nitơ', AMMONIA];
export const REQUIRED = 3;
