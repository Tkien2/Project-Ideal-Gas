import { intro, outro } from './story.js';
import { createExperiment } from './Experiment.js';

export default {
  id: 'amontons',
  card: { kicker: 'PARIS, PHÁP · 1702', title: 'Guillaume Amontons', subtitle: 'Đun nóng khí làm áp suất tăng' },
  scene: 'amontons-lab',
  objective: 'Đo ở 3 nhiệt độ, rồi tìm nơi áp suất bằng 0.',
  intro,
  experiment: createExperiment,
  outro,
  notes: [{
    id: 'amontons-law',
    title: 'Áp suất và nhiệt độ (Amontons, 1702)',
    text: 'Thể tích không đổi thì áp suất khí tăng đều theo nhiệt độ. Kéo dài đường thẳng, áp suất về 0 ở khoảng −240 °C (theo số đo của Amontons).',
  }],
};
