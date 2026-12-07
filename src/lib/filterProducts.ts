import type { Product } from '@/data/products';

export type SortKey = 'newest' | 'low' | 'high' | 'az' | 'za';

export const sortOptions: { value: SortKey; label: string }[] = [
  { value: 'newest', label: 'Newest first' },
  { value: 'low', label: 'Lowest price first' },
  { value: 'high', label: 'Highest price first' },
  { value: 'az', label: 'A–Z' },
  { value: 'za', label: 'Z–A' },
];

const plain = (s: string) => s.replace('[', '');

export function filterProducts(
  list: Product[],
  { category = 'all', sort = 'newest', query = '' }: { category?: string; sort?: SortKey; query?: string },
) {
  let out = list.filter((p) => category === 'all' || p.category === category);
  const term = query.trim().toLowerCase();
  if (term) out = out.filter((p) => `${p.name} ${p.category} ${p.year} ${p.photo}`.toLowerCase().includes(term));
  const byName = (a: Product, b: Product) => plain(a.name).localeCompare(plain(b.name));
  if (sort === 'az') out = [...out].sort(byName);
  if (sort === 'za') out = [...out].sort((a, b) => byName(b, a));
  // pieces without a price yet sort last
  if (sort === 'low') out = [...out].sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
  if (sort === 'high') out = [...out].sort((a, b) => (b.price ?? -Infinity) - (a.price ?? -Infinity));
  return out;
}

export const pad = (n: number) => String(n).padStart(2, '0');
