'use client';

import { useRef } from 'react';
import { useDragLoop } from '@/hooks/useDragLoop';
import { Media } from '@/components/ui/Media';
import type { Product } from '@/data/products';

const views = ['front', 'side', 'top', 'back'];

/**
 * Product page backdrop: the piece's angles on one continuous surface,
 * looping on their own and draggable. Shoot every angle on the same plain
 * background so the joins stay invisible.
 */
export function AngleLoop({ product }: { product: Product }) {
  const row = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  useDragLoop(row, track, { loop: true, pauseOnHover: false });

  // With real photos show exactly those; otherwise the four placeholder views.
  const shots = product.angles?.length
    ? product.angles.map((src, i) => ({ view: views[i] ?? `angle ${i + 1}`, src }))
    : views.map((v) => ({ view: v, src: product.image }));
  return (
    <div ref={row} className="dragrow" data-cursor="drag">
      <div ref={track} className="dragrow__track">
        {[...shots, ...shots].map((s, i) => (
          <div key={i} className="angle" aria-hidden={i >= shots.length || undefined}>
            <Media src={s.src} alt={`${product.name}, ${s.view} view`} label={`${product.photo}, ${s.view} view`} sizes="640px" />
          </div>
        ))}
      </div>
    </div>
  );
}
