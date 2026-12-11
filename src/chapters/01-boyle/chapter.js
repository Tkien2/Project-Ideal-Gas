import { intro, outro } from './story.js';
import { createExperiment } from './Experiment.js';

export default {
  id: 'boyle',
  title: 'Chương 1 · Robert Boyle, 1662',
  objective: 'Đo ít nhất 4 lần, rồi tìm đại lượng không đổi.',
  intro,
  outro,
  experiment: createExperiment,
  note: {
    id: 'boyle-law',
    title: 'Định luật Boyle',
    text: 'p × V = hằng số',
  },
};
