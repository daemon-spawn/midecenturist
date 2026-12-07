'use client';

import { useState } from 'react';
import { Dropdown } from '@/components/ui/Dropdown';
import { categories } from '@/data/categories';
import type { Product } from '@/data/products';
import { pad, sortOptions, type SortKey } from '@/lib/filterProducts';

type Props = {
  products: Product[];
  category: string;
  onCategory: (slug: string) => void;
  sort: SortKey;
  onSort: (s: SortKey) => void;
  /** Pass both to show the search button and field. */
  query?: string;
  onQuery?: (q: string) => void;
  /** Hide categories that have no pieces. */
  hideEmpty?: boolean;
  sortAlign?: 'left' | 'right';
};

/** Category pills with counts, the sort dropdown and (optionally) search. */
export function ShopControls({ products, category, onCategory, sort, onSort, query, onQuery, hideEmpty, sortAlign = 'left' }: Props) {
  const [searching, setSearching] = useState(false);
  const count = (slug: string) => products.filter((p) => p.category === slug).length;
  const pills = [
    { slug: 'all', name: 'all', n: products.length },
    ...categories.map((c) => ({ slug: c.slug, name: c.name, n: count(c.slug) })).filter((c) => !hideEmpty || c.n > 0),
  ];

  return (
    <div className="controls">
      <div className="controls__pills">
        {pills.map((c) => (
          <button
            key={c.slug}
            className={`pill ${c.slug === category ? 'on' : ''}`}
            aria-pressed={c.slug === category}
            onClick={() => onCategory(c.slug)}
          >
            {c.name} ({pad(c.n)})
          </button>
        ))}
      </div>
      <div className="controls__right">
        <span className="controls__label">Sort by</span>
        <Dropdown label="Sort by" value={sort} options={sortOptions} onChange={onSort} align={sortAlign} />
        {onQuery && (
          <>
            {searching && (
              <input
                type="search"
                className="search"
                aria-label="Search pieces"
                placeholder="Search pieces"
                autoFocus
                value={query}
                onChange={(e) => onQuery(e.target.value)}
              />
            )}
            <button
              className={`pill pill--icon ${searching ? 'on' : ''}`}
              aria-expanded={searching}
              onClick={() => {
                setSearching(!searching);
                onQuery('');
              }}
            >
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-4-4" />
              </svg>
              {searching ? 'Close' : 'Search'}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
