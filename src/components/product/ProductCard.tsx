'use client';

import Link from 'next/link';
import type { CSSProperties } from 'react';
import { useStore } from '@/context/StoreContext';
import { Media } from '@/components/ui/Media';
import { RollText } from '@/components/ui/RollText';
import { formatPrice, type Product } from '@/data/products';
import { categoryName } from '@/data/categories';

type Props = {
  product: Product;
  /** Image height in px. */
  height?: number;
  /** Second copy inside a looping row: hidden from assistive tech and the tab order. */
  duplicate?: boolean;
  /** Grow the cursor over the image. Off inside drag rows, which show "drag". */
  viewCursor?: boolean;
  tone?: string;
  className?: string;
  style?: CSSProperties;
};

/** Product tile used in the shop grid, the homepage row and related lists. */
export function ProductCard({ product: p, height = 400, duplicate, viewCursor = true, tone, className = '', style }: Props) {
  const { inCart, toggleCart } = useStore();
  const gone = p.status !== 'Available';
  const added = inCart(p.id);
  const tab = duplicate ? -1 : 0;

  return (
    <div className={`card ${className}`.trim()} style={style} aria-hidden={duplicate || undefined}>
      <Link
        href={`/product/${p.slug}`}
        className="card__img"
        aria-label={p.name}
        tabIndex={tab}
        data-cursor={viewCursor ? 'view' : undefined}
      >
        <Media src={p.image} alt={p.name} label={p.photo} tone={tone} style={{ height }} sizes="(max-width: 900px) 50vw, 33vw" />
        <span className={`badge ${gone ? 'badge--light' : ''}`}>{p.status}</span>
      </Link>
      <div className="card__meta meta">
        <span>{categoryName(p.category)}</span>
        <span>{p.year}</span>
      </div>
      <div className="card__title">
        <span>{p.name}</span>
        <span>{formatPrice(p)}</span>
      </div>
      <button className={`atc ${added ? 'in' : ''}`} tabIndex={tab} disabled={gone} onClick={() => toggleCart(p.id)}>
        <RollText>{gone ? p.status : added ? 'In your cart' : 'Add to cart'}</RollText>
      </button>
    </div>
  );
}
