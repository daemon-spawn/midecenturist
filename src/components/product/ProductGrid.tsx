'use client';

import { useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap';
import { ProductCard } from '@/components/product/ProductCard';
import type { Product } from '@/data/products';

/** Three-across grid of product cards. Cards fade in whenever the list changes. */
export function ProductGrid({ products, emptyText }: { products: Product[]; emptyText?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const key = products.map((p) => p.id).join(',');

  useGSAP(
    () => {
      if (prefersReducedMotion() || !ref.current) return;
      gsap.fromTo(
        ref.current.children,
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.05 },
      );
    },
    { dependencies: [key], scope: ref },
  );

  if (!products.length) return <p className="empty">{emptyText ?? 'No pieces match.'}</p>;
  return (
    <div ref={ref} className="g3 grid-products">
      {products.map((p, i) => (
        <ProductCard key={p.id} product={p} tone={i % 2 ? 'var(--grey-3)' : 'var(--grey-2)'} />
      ))}
    </div>
  );
}
