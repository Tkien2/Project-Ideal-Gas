import { intro, outro } from './story.js';
import { createExperiment } from './Experiment.js';

export default {
  id: 'thomson',
  card: { kicker: 'GLASGOW, SCOTLAND · 1848', title: 'William Thomson', subtitle: 'Một thang nhiệt độ bắt đầu từ độ không' },
  scene: 'thomson-study',
  objective: 'Dời gốc để V tỉ lệ với nhiệt độ mới.',
  intro,
  experiment: createExperiment,
  outro,
  notes: [{
    id: 'thomson-scale',
    title: 'Thang nhiệt độ tuyệt đối (Thomson, 1848)',
    text: 'Độ không ứng với khoảng −273 °C trên nhiệt kế không khí. Đặt T = t + 273 (ngày nay 273,15) thì V tỉ lệ với T khi p không đổi. Thang của Thomson dựa trên lý thuyết Carnot, không phụ thuộc chất nào.',
  }],
};
