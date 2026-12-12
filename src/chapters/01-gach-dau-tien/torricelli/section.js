import { intro, outro } from './story.js';
import { createExperiment } from './Experiment.js';

export default {
  id: 'torricelli',
  card: { kicker: 'FLORENCE, Ý · 1643', title: 'Evangelista Torricelli', subtitle: 'Không khí có thể tạo ra áp suất' },
  scene: 'torricelli-study', // ảnh minh họa khi quay lại sau thí nghiệm
  objective: 'Úp ống thủy ngân vào chậu, đo cột thủy ngân và tìm thứ giữ nó đứng yên.',
  intro,
  experiment: createExperiment,
  outro,
  notes: [
    {
      id: 'torricelli-pressure',
      title: 'Không khí có áp suất (Torricelli, 1643)',
      text: 'Cột thủy ngân trong ống dừng ở khoảng 76 cm vì áp suất khí quyển đè lên mặt thủy ngân trong chậu: p ≈ ρgh ≈ 1,01 × 10⁵ Pa.',
    },
  ],
};
