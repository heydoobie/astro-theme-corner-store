import { dispensarySite } from '../site.config';

// The category tiles on the dispensary home page. Each one has a matching photo in src/assets/images (cat-flower.webp
// and so on), all shot on the same counter so they read as a set.
export const categories = [
  { slug: 'flower', name: 'Flower', line: 'By the eighth, quarter, and ounce.', alt: 'A glass jar of cured flower with its cream lid off and two loose buds beside it on a maple counter against a green paneled wall' },
  { slug: 'pre-rolls', name: 'Pre-Rolls', line: 'Singles and packs.', alt: 'Three pre-rolls in unbleached paper on a speckled cream dish on a maple counter against a green paneled wall' },
  { slug: 'vapes', name: 'Vapes', line: 'Cartridges and all-in-one devices.', alt: 'A glass cartridge of golden oil standing beside a slim cream battery on a maple counter against a green paneled wall' },
  { slug: 'edibles', name: 'Edibles', line: 'Chocolate, baked goods, and drinks.', alt: 'A dark chocolate bar in a kraft wrapper with two squares broken off, beside a cream plate of two oat cookies on a maple counter' },
  { slug: 'concentrates', name: 'Concentrates', line: 'Rosin, live resin, and hash.', alt: 'An open glass jar of golden rosin with its cream lid and a steel tool on a maple counter against a green paneled wall' },
  { slug: 'tinctures', name: 'Tinctures and Topicals', line: 'Drops, balms, and lotions.', alt: 'Two amber dropper bottles and an open tin of pale balm on a maple counter against a green paneled wall' },
];

export function categoryHref(slug: string): string {
  return dispensarySite.menu.categoryHref.replace('{category}', slug);
}
