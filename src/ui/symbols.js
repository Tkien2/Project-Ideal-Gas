/**
 * Nội dung bảng tra cứu ký hiệu. Thêm đại lượng mới: thêm một dòng { symbol, text } vào nhóm phù hợp.
 */
export const symbolGroups = [
  {
    title: 'Áp suất và thể tích',
    items: [
      { symbol: 'p', text: 'Áp suất. Game dùng atm, cmHg hoặc Pa tùy thí nghiệm.' },
      { symbol: 'p₀', text: 'Áp suất ở trạng thái gốc (1 atm).' },
      { symbol: 'h', text: 'Độ cao cột thủy ngân, hoặc chênh lệch mực thủy ngân (cm).' },
      { symbol: 'ρ, g', text: 'Khối lượng riêng; gia tốc trọng trường. Áp suất của cột chất lỏng: p ≈ ρgh.' },
      { symbol: 'V', text: 'Thể tích của cả lượng khí, đo bằng “phần”: 100 phần ở 0 °C.' },
      { symbol: 'V₀', text: 'Thể tích ở 0 °C và áp suất p₀.' },
      { symbol: 'V′', text: 'Thể tích ở nhiệt độ t và áp suất p, sau khi nén từ p₀ (cùng nhiệt độ t).' },
      { symbol: 'v', text: 'Thể tích riêng: thể tích của 1 kg khí, đơn vị m³/kg (phương trình Clausius). Chữ hoa V là cả lượng khí, chữ thường v là một đơn vị khối lượng.' },
    ],
  },
  {
    title: 'Nhiệt độ',
    items: [
      { symbol: 't', text: 'Nhiệt độ Celsius (°C). Thí nghiệm của Charles dùng độ Réaumur (°Ré).' },
      { symbol: 'T', text: 'Nhiệt độ tuyệt đối (K): T = t + 273 (giá trị hiện đại: 273,15).' },
      { symbol: 'T′', text: 'Nhiệt độ tính từ gốc đã dời: T′ = t + a (thí nghiệm Thomson).' },
      { symbol: 'a', text: 'Số độ dưới 0 °C của gốc mới, bằng 1/α: khoảng 267 (Gay-Lussac) hoặc 273 (Regnault).' },
      { symbol: 'α', text: 'Hệ số giãn nở mỗi độ: 1/267 ≈ 0,00375 (Gay-Lussac); 0,003665 (Regnault, Magnus).' },
    ],
  },
  {
    title: 'Hằng số R',
    items: [
      { symbol: 'R', text: 'Clapeyron (1834): pV = R(267 + t), với R = p₀V₀/267 (atm · phần/°C). R phụ thuộc lượng khí và loại khí.' },
      { symbol: 'R', text: 'Clausius (1850): pv = R(273 + t). R riêng cho từng khí, đơn vị J/(kg · K).' },
    ],
  },
  {
    title: 'Quy ước viết',
    items: [
      { symbol: 'x₀', text: 'Chỉ số dưới 0: trạng thái gốc (0 °C, p₀).' },
      { symbol: 'x′', text: 'Dấu phẩy trên: trạng thái sau khi đổi áp suất.' },
      { symbol: '∝', text: 'Tỉ lệ thuận.' },
      { symbol: '1,5', text: 'Số thập phân viết bằng dấu phẩy.' },
    ],
  },
];
