'use client';

import { useRef } from 'react';
import { useDragLoop } from '@/hooks/useDragLoop';
import { ProductCard } from '@/components/product/ProductCard';
import type { Product } from '@/data/products';

/**
 * Horizontal row of product cards: it drifts on its own, can be dragged, and
 * is held in place while the page scroll pushes it sideways.
 * With fewer than four pieces it stops looping so nothing repeats on screen.
 */
export function ProductRow({ products }: { products: Product[] }) {
  const row = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const loop = products.length >= 4;
  const list = loop ? [...products, ...products] : products;
  const key = products.map((p) => p.id).join(',');

  useDragLoop(row, track, { loop, pin: true, pauseOnHover: true }, [key]);

  return (
    <div ref={row} className="dragrow" data-cursor="drag">
      <div ref={track} className="dragrow__track" style={{ gap: 24 }}>
        {list.map((p, i) => (
          <ProductCard
            key={`${p.id}-${i}`}
            product={p}
            height={460}
            duplicate={i >= products.length}
            viewCursor={false}
            tone={(i % products.length) % 2 ? 'var(--grey-3)' : 'var(--grey-2)'}
            className="card--row"
          />
        ))}
      </div>
    </div>
  );
}
