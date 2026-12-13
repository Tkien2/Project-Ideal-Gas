import { intro, outro } from './story.js';
import { createExperiment } from './Experiment.js';

export default {
  id: 'charles',
  card: { kicker: 'PARIS, PHÁP · 1787', title: 'Jacques Charles', subtitle: 'Khí nóng lên thì nở ra' },
  scene: 'charles-lab',
  objective: 'Đun đến nước sôi, so sánh năm ống khí.',
  intro,
  experiment: createExperiment,
  outro,
  notes: [{
    id: 'charles-law',
    title: 'Khí nóng lên thì nở ra (Charles, khoảng 1787)',
    text: 'Áp suất không đổi, nhiều khí giãn nở gần như nhau khi đun nóng. Khí tan trong nước cho kết quả khác. Charles không công bố.',
  }],
};
