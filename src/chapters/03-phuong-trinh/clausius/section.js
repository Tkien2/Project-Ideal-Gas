import { intro, outro } from './story.js';
import { createExperiment } from './Experiment.js';

export default {
  id: 'clausius',
  card: { kicker: 'BERLIN, ĐỨC · 1850', title: 'Rudolf Clausius', subtitle: 'Từ 267 lên 273, và R của từng khí' },
  scene: 'clausius-study',
  objective: 'Đo 3 khí ở 2 nhiệt độ, so sánh R.',
  intro,
  experiment: createExperiment,
  outro,
  notes: [{
    id: 'clausius-equation',
    title: 'Phương trình Clausius (1850)',
    text: 'pv = R(273 + t), v là thể tích một đơn vị khối lượng khí, R riêng cho từng khí. Đặt T = 273 + t thì pv = RT. Khí thật lệch nhẹ so với định luật, nhất là gần lúc hóa lỏng.',
  }],
};
