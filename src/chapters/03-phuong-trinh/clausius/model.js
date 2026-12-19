/**
 * Clausius (1850): pv = R(273 + t), với v là thể tích của một đơn vị khối lượng khí.
 * Hằng số 273 từ hệ số giãn nở 0,003665 của không khí (Magnus, Regnault); R riêng của mỗi khí.
 * Khối lượng riêng hiện đại ở 0 °C, 1 atm, xem như khí lý tưởng.
 */
export const A = 273;
export const P = 101325; // Pa, 1 atm
export const GASES = [
  { id: 'air', name: 'Không khí', rho0: 1.2929, color: 0x9fbdb2 },
  { id: 'hydro', name: 'Hydro', rho0: 0.08987, color: 0xd8c68a },
  { id: 'co2', name: 'Carbon dioxide', rho0: 1.977, color: 0xb38a6a },
];
/** v ở nhiệt độ t, m³/kg, áp suất 1 atm */
export const specificVolume = (gas, t) => (1 / gas.rho0) * (1 + t / A);
/** R = pv / (273 + t), J/(kg·K) */
export const R = (gas, t) => (P * specificVolume(gas, t)) / (A + t);

/** Số có dấu phẩy thập phân kiểu Việt Nam, đủ n chữ số có nghĩa */
export const vnSig = (x, n = 4) => Number(x.toPrecision(n)).toString().replace('.', ',');
