import { intro, outro } from './story.js';
import { createExperiment } from './Experiment.js';

export default {
  id: 'gaylussac',
  card: { kicker: 'PARIS, PHÁP · 1802', title: 'Joseph Louis Gay-Lussac', subtitle: 'Đo sự giãn nở của nhiều loại khí' },
  scene: 'gaylussac-lab',
  objective: 'Đo 3 khí (có amoniac), rồi tìm nơi V = 0.',
  intro,
  experiment: createExperiment,
  outro,
  notes: [{
    id: 'gaylussac-law',
    title: 'Định luật giãn nở (Gay-Lussac, 1802)',
    text: 'Áp suất không đổi, các khí khô nở như nhau: từ 0 đến 100 °C, 100 phần thành 137,5 phần (khoảng 1/266,66 mỗi độ). Ngoại suy: V = 0 ở gần −267 °C.',
  }],
};
