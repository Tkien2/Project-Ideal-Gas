export const intro = [
  { text: 'Paris, năm 1834. Sadi Carnot đã mất hai năm trước, và bài viết về động lực của nhiệt của ông gần như không ai đọc. Kỹ sư Émile Clapeyron đọc nó, rồi quyết định diễn đạt lại ý của Carnot bằng toán học và đồ thị.', show: 'clapeyron-study' },
  { speaker: 'Clapeyron', portrait: 'clapeyron', text: 'Muốn tính công của khí khi nó giãn nở, tôi cần biết liên hệ giữa áp suất, thể tích và nhiệt độ. Mariotte cho tôi một nửa, Gay-Lussac cho nửa còn lại.' },
  { speaker: 'Clapeyron', portrait: 'clapeyron', text: 'Tôi sẽ ghép hai định luật làm một, rồi kiểm tra bằng số: nếu phương trình đúng thì phải có một đại lượng không đổi.' },
  { text: 'Hãy đo một lượng khí nhốt dưới pít-tông. Chọn nhiệt độ t và áp suất p, rồi ghi số liệu. (Dụng cụ được dựng lại giản lược. Trong bài báo, Clapeyron kiểm tra sự không đổi của tỉ số trên số liệu thực nghiệm có sẵn.)' },
];

export const outro = [
  { speaker: 'Clapeyron', portrait: 'clapeyron', text: 'Giữ áp suất p₀, khí giãn nở đều theo nhiệt độ:\nV = V₀ + ΔV = V₀ + V₀t/267 = V₀(1 + t/267)', show: 'clapeyron-study' },
  { speaker: 'Clapeyron', portrait: 'clapeyron', text: 'Giữ nhiệt độ t, nén từ p₀ lên p. Theo Mariotte, p₀V = pV′. Thay V vào:\npV′ = p₀V₀(1 + t/267) = (p₀V₀/267)(267 + t)' },
  { speaker: 'Clapeyron', portrait: 'clapeyron', text: 'Với một lượng khí nhất định, p₀V₀/267 là một hằng số. Gọi nó là R, ta được:\npV′ = R(267 + t)' },
  { text: 'Một phương trình duy nhất thay cho hai định luật riêng rẽ. R phụ thuộc vào lượng khí và loại khí, còn 267 đến từ hệ số giãn nở 1/267 mỗi độ của Gay-Lussac. Ngày nay ta thay 267 bằng 273, nhưng hình dạng phương trình vẫn là của Clapeyron.' },
];
