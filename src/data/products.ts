export type ProductStatus = 'Available' | 'Reserved' | 'Sold';

export type Product = {
  id: number;
  slug: string;
  name: string;
  category: string; // a slug from data/categories.ts
  year: string;
  price: number | null; // rand; null until known
  status: ProductStatus;
  photo: string; // label shown while there is no image
  image?: string; // card image, e.g. '/images/sideboard.jpg'
  angles?: string[]; // product-page loop: front, side, top, back
  description: string;
  details: string[]; // pills on the product page
  featured?: boolean; // shown in the homepage hero slideshow
};

const todo = (
  id: number,
  slug: string,
  label: string,
  category: string,
  status: ProductStatus = 'Available',
): Product => ({
  id,
  slug,
  name: `[${label.toUpperCase()} NAME]`,
  category,
  year: '[YEAR]',
  price: null,
  status,
  photo: label,
  description: '[PIECE DESCRIPTION: two or three sentences on the design, the maker and what was restored.]',
  details: ['[YEAR]', '[MATERIAL]', '[W × D × H cm]', '[CONDITION]'],
});

/** Numbered shots from one photo set: shots('chairs', 1, 3) -> ['/images/chairs/chairs-01.jpg', ...]. */
const shots = (set: string, ...n: number[]) => n.map((i) => `/images/${set}/${set}-${String(i).padStart(2, '0')}.jpg`);
const ig = (n: number) => `/images/instagram/ig-${String(n).padStart(2, '0')}.jpg`;

/** A placeholder product that has photos: the first shot is the card image, all of them loop on the product page. */
const pictured = (base: Product, images: string[], featured = false): Product => ({
  ...base,
  image: images[0],
  angles: images.length > 1 ? images : undefined,
  featured,
});

// Photos are real (old site shoot + Instagram @midcenturist_sa); names, prices, years and
// descriptions are still placeholders except the sideboard. Replace with the client's stock
// (or swap this file for a CMS / API call that returns the same shape).
export const products: Product[] = [
  {
    id: 1,
    slug: 'danish-teak-sideboard',
    name: 'Danish Teak Sideboard',
    category: 'living-room',
    year: 'c. 1962',
    price: 14500,
    status: 'Available',
    photo: 'sideboard',
    image: ig(4),
    description: '[PIECE DESCRIPTION: two or three sentences on the design, the maker and what was restored.]',
    details: ['c. 1962', 'Teak', '[W × D × H cm]', '[CONDITION]'],
  },
  pictured(todo(2, 'dining-table', 'dining table', 'dining-room'), shots('collection', 19, 25, 1, 28), true),
  pictured(todo(3, 'armchairs', 'armchairs', 'living-room'), shots('chairs', 1, 3, 2, 6), true),
  pictured(todo(4, 'velvet-sofa', 'velvet sofa', 'living-room'), shots('suede-couch', 5, 1, 4, 7), true),
  pictured(todo(5, 'tufted-sofa', 'tufted sofa', 'living-room'), shots('office-couch', 4, 6, 5, 7), true),
  pictured(todo(6, 'dining-chairs', 'dining chairs', 'dining-room'), shots('collection', 7, 5, 6, 10)),
  pictured(todo(7, 'club-chairs', 'club chairs', 'living-room'), shots('suede-chairs', 6, 2, 1, 10)),
  pictured(todo(8, 'lounge-chairs', 'lounge chairs', 'living-room'), shots('oldschool-chairs', 6, 3, 1, 5)),
  pictured(todo(9, 'daybed', 'daybed', 'living-room'), ['/images/site/mision2.jpg', '/images/site/mision1.jpg', ig(2)]),
  pictured(todo(10, 'three-seater-sofa', 'three-seater sofa', 'living-room'), ['/images/site/landing2.jpg']),
  pictured(todo(11, 'sofa-with-side-table', 'sofa with side table', 'living-room'), ['/images/site/landing4.jpg']),
  pictured(todo(12, 'swivel-chairs', 'swivel chairs', 'workspace'), [ig(1)]),
  pictured(todo(13, 'easy-chairs', 'easy chairs', 'living-room'), [ig(3)]),
  pictured(todo(14, 'round-dining-set', 'round dining set', 'dining-room'), [ig(6)]),
  pictured(todo(15, 'egg-chair', 'egg chair', 'living-room'), [ig(7)]),
  pictured(todo(16, 'occasional-chairs', 'occasional chairs', 'living-room'), [ig(9)]),
  pictured(todo(17, 'slatted-sofa', 'slatted sofa', 'living-room'), [ig(11)]),
  pictured(todo(18, 'low-lounge-chairs', 'low lounge chairs', 'living-room'), [ig(12)]),
  // No photos yet for these.
  todo(19, 'bedside-cabinet', 'bedside cabinet', 'bedroom', 'Reserved'),
  todo(20, 'floor-lamp', 'floor lamp', 'decor'),
  todo(21, 'writing-desk', 'writing desk', 'workspace'),
  todo(22, 'coffee-table', 'coffee table', 'living-room', 'Sold'),
  todo(23, 'patio-chair', 'patio chair', 'outdoor'),
];

export const formatPrice = (p: Product) =>
  p.price == null ? '[PRICE]' : `R ${p.price.toLocaleString('en-ZA').replace(/ /g, ',')}`;

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const similarTo = (p: Product) =>
  products.find((x) => x.category === p.category && x.id !== p.id && x.status !== 'Sold');
