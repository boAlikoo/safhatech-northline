// Local photos from src/assets/images, looked up by file name.
const images = import.meta.glob('../assets/images/*', { eager: true, query: '?url', import: 'default' });

import { pick } from '../utils/i18n.js';

export default function Photo({ image, lang = 'en', eager = false }) {
  const src = images['../assets/images/' + image.file];
  return src
    ? <img src={src} alt={pick(image.alt, lang)} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" />
    : null;
}
