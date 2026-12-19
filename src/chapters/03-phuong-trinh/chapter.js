import clapeyron from './clapeyron/section.js';
import thomson from './thomson/section.js';
import clausius from './clausius/section.js';

export default {
  id: 'phuong-trinh',
  title: 'Chương III · Những định luật được ghép thành một phương trình',
  sections: [clapeyron, thomson, clausius],
  endCard: {
    kicker: 'HẾT CHƯƠNG III',
    title: 'Một phương trình',
    subtitle: 'Từ pV = R(267 + t) đến pv = RT',
  },
};
