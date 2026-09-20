import { FontLoader, Font } from 'three/examples/jsm/loaders/FontLoader.js';
import fontJson from '../../../public/fonts/helvetiker_bold.typeface.json' with { type: 'json' };

let cachedFont: Font | null = null;

export function getSharedFont(): Font {
  if (!cachedFont) {
    const loader = new FontLoader();
    cachedFont = loader.parse(fontJson);
  }
  return cachedFont;
}
