'use client';

import { useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '@/lib/gsap';
import { Media } from '@/components/ui/Media';
import { SoldModal } from '@/components/sold/SoldModal';
import { pad } from '@/lib/filterProducts';
import type { SoldPiece } from '@/data/sold';

const COLUMNS = 4;
// per-column start offset, then a repeating rhythm of width, indent, gap and shape
const colOffset = [0, 150, 60, 210];
const widths = [100, 64, 86, 56, 94, 72];
const indents = [0, 36, 0, 44, 6, 0];
const gaps = [150, 110, 190, 130, 220, 170];
const ratios = ['1 / 1', '4 / 5', '5 / 4', '3 / 4', '1 / 1', '4 / 5'];
const tones = ['#E4E4E4', '#D2D2D2', '#EDEDED', '#C6C6C6'];

/**
 * Staggered gallery of sold pieces. Images vary in size and position, wipe in
 * as they are reached and drift inside their frames while scrolling.
 * Clicking one opens it in a modal.
 */
export function SoldGallery({ pieces }: { pieces: SoldPiece[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<SoldPiece | null>(null);
  const perCol = Math.ceil(pieces.length / COLUMNS);
  const cols = Array.from({ length: COLUMNS }, (_, c) => pieces.slice(c * perCol, (c + 1) * perCol));

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.set('.sold__item', { clipPath: 'inset(100% 0% 0% 0%)' });
      ScrollTrigger.batch('.sold__item', {
        start: 'top 86%',
        once: true,
        onEnter: (els) => gsap.to(els, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'power4.out', stagger: 0.12 }),
      });
      gsap.utils.toArray<HTMLElement>('.sold__inner').forEach((el) =>
        gsap.fromTo(
          el,
          { y: 60, scale: 1.08 },
          { y: -60, scale: 1, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } },
        ),
      );
    },
    { scope: root },
  );

  return (
    <>
      <div ref={root} className="g4 sold">
        {cols.map((col, c) => (
          <div key={c} className="sold__col" style={{ marginTop: colOffset[c] }}>
            {col.map((piece, i) => {
              const k = (i + c * 2) % 6;
              return (
                <button
                  key={piece.id}
                  className="sold__item"
                  data-cursor="view"
                  aria-label={`Sold piece ${pad(piece.id)}`}
                  style={{ width: `${widths[k]}%`, marginLeft: `${indents[k]}%`, marginTop: i ? gaps[k] : 0 }}
                  onClick={() => setOpen(piece)}
                >
                  <div className="sold__inner" style={{ aspectRatio: ratios[(i + c) % 6] }}>
                    <Media src={piece.image} alt={piece.name} label={`sold piece ${pad(piece.id)}`} tone={tones[(c + i) % 4]} sizes="25vw" />
                  </div>
                </button>
              );
            })}
          </div>
        ))}
      </div>
      <SoldModal piece={open} onClose={() => setOpen(null)} />
    </>
  );
}
