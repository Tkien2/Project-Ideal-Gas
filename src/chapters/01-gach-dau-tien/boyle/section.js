import { intro, outro } from './story.js';
import { createExperiment } from './Experiment.js';

export default {
  id: 'boyle',
  card: { kicker: 'OXFORD, ANH · 1662', title: 'Robert Boyle', subtitle: 'Nén khí làm áp suất tăng' },
  scene: 'boyle-lab',
  objective: 'Đo ít nhất 4 lần, rồi tìm đại lượng không đổi.',
  intro,
  experiment: createExperiment,
  outro,
  notes: [
    {
      id: 'boyle-law',
      title: 'Định luật Boyle (1662)',
      text: 'Với một lượng khí xác định ở nhiệt độ không đổi: pV = hằng số, hay p₁V₁ = p₂V₂.',
    },
  ],
};
