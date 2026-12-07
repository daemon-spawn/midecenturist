'use client';

import { useState } from 'react';
import { PageHero } from '@/components/sections/PageHero';
import { ProductGrid } from '@/components/product/ProductGrid';
import { ShopControls } from '@/components/product/ShopControls';
import { categoryName } from '@/data/categories';
import { products } from '@/data/products';
import { filterProducts, pad, type SortKey } from '@/lib/filterProducts';

/** The whole Shop page: title with live count, controls and the product grid. */
export function ShopView({ initialCategory = 'all' }: { initialCategory?: string }) {
  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState<SortKey>('newest');
  const [query, setQuery] = useState('');
  const list = filterProducts(products, { category, sort, query });
  const title = category === 'all' ? 'all pieces.' : `${categoryName(category)}.`;

  return (
    <>
      <PageHero
        label="Shop"
        size="lg"
        lines={[
          <>
            {title} <sup>({pad(list.length)})</sup>
          </>,
        ]}
      />
      <section className="wrap section section--flush-top">
        <div className="controls-wrap controls-wrap--both">
          <ShopControls
            products={products}
            category={category}
            onCategory={setCategory}
            sort={sort}
            onSort={setSort}
            query={query}
            onQuery={setQuery}
          />
        </div>
        <ProductGrid products={list} emptyText="No pieces match that search. Try another word, or clear the search." />
      </section>
    </>
  );
}
