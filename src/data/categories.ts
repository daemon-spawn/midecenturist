export type Category = { slug: string; name: string; blurb: string; image?: string };

// `blurb` lines are draft wording. `image` is optional: add a path under /public/images.
export const categories: Category[] = [
  { slug: 'living-room', name: 'living room', blurb: 'Sofas, armchairs, sideboards and coffee tables.', image: '/images/suede-couch/suede-couch-03.jpg' },
  { slug: 'dining-room', name: 'dining room', blurb: 'Dining tables, chairs and servers.', image: '/images/collection/collection-16.jpg' },
  { slug: 'bedroom', name: 'bedroom', blurb: 'Bedside cabinets, dressers and wardrobes.' },
  { slug: 'decor', name: 'décor elements', blurb: 'Lamps, mirrors, ceramics and wall pieces.', image: '/images/decor/decor-02.jpg' },
  { slug: 'workspace', name: 'creative workspace', blurb: 'Writing desks, shelving and task chairs.', image: '/images/workspace/workspace-07.jpg' },
  { slug: 'outdoor', name: 'outdoor', blurb: 'Patio and garden pieces.' },
];

export const categoryName = (slug: string) => categories.find((c) => c.slug === slug)?.name ?? slug;
