'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Reveal } from '@/components/motion/Reveal';
import { SectionHead } from '@/components/sections/SectionHead';
import { ProductRow } from '@/components/product/ProductRow';
import { ShopControls } from '@/components/product/ShopControls';
import { products } from '@/data/products';
import { filterProducts, pad, type SortKey } from '@/lib/filterProducts';

// the homepage shows the first eight pieces; the Shop page shows everything
const featured = products.slice(0, 8);

/** "featured products." with filters, sort and the auto-scrolling, draggable row. */
export function FeaturedProducts() {
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState<SortKey>('newest');
  const list = filterProducts(featured, { category, sort });

  return (
    <section className="wrap section">
      <SectionHead
        title={
          <>
            featured <span className="light">products.</span> <sup>({pad(list.length)})</sup>
          </>
        }
        aside={
          <Link href="/shop" className="text-link">
            <span className="ul">View the full catalogue &rarr;</span>
          </Link>
        }
      />
      <Reveal className="controls-wrap">
        <ShopControls products={featured} category={category} onCategory={setCategory} sort={sort} onSort={setSort} hideEmpty sortAlign="right" />
      </Reveal>
      <ProductRow products={list} />
    </section>
  );
}
