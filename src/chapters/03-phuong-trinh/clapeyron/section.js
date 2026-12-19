import { intro, outro } from './story.js';
import { createExperiment } from './Experiment.js';

export default {
  id: 'clapeyron',
  card: { kicker: 'PARIS, PHÁP · 1834', title: 'Émile Clapeyron', subtitle: 'Ghép hai định luật thành một phương trình' },
  scene: 'clapeyron-study',
  objective: 'Ghi 5 phép đo, tìm đại lượng không đổi.',
  intro,
  experiment: createExperiment,
  outro,
  notes: [{
    id: 'clapeyron-equation',
    title: 'Phương trình Clapeyron (1834)',
    text: 'Một lượng khí xác định: pV = R(267 + t), t tính bằng °C. Suy ra từ V = V₀(1 + t/267) ở áp suất p₀ và định luật Boyle p₀V = pV′; R = p₀V₀/267.',
  }],
};
