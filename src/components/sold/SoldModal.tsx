'use client';

import { useEffect, useRef } from 'react';
import { useLockScroll } from '@/components/layout/SmoothScroll';
import { Button } from '@/components/ui/Button';
import { Media } from '@/components/ui/Media';
import { pad } from '@/lib/filterProducts';
import type { SoldPiece } from '@/data/sold';

/** Sold piece opened over a blurred page, with a "request something similar" button. */
export function SoldModal({ piece, onClose }: { piece: SoldPiece | null; onClose: () => void }) {
  const last = useRef<SoldPiece | null>(null);
  if (piece) last.current = piece; // keep content while the modal fades out
  const shown = piece ?? last.current;
  const closeBtn = useRef<HTMLButtonElement>(null);
  useLockScroll(!!piece);

  useEffect(() => {
    if (!piece) return;
    closeBtn.current?.focus();
    const key = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [piece, onClose]);

  return (
    <div className={`modal ${piece ? 'on' : ''}`} role="dialog" aria-modal="true" aria-label="Sold piece" aria-hidden={!piece}>
      <button className="modal__backdrop" aria-label="Close" tabIndex={-1} onClick={onClose} />
      {shown && (
        <div className="modal__content" data-lenis-prevent>
          <div className="modal__figure">
            <Media src={shown.image} alt={shown.name} label={`sold piece ${pad(shown.id)}`} sizes="50vw" />
          </div>
          <div className="modal__text">
            <button ref={closeBtn} className="hb modal__close" aria-label="Close" onClick={onClose} tabIndex={piece ? 0 : -1}>
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 14 13" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M1 0.5L13 12.5M13 0.5L1 12.5" />
              </svg>
            </button>
            <span className="meta">Sold &middot; {shown.soldIn}</span>
            <h2>{shown.name}</h2>
            <p>{shown.note}</p>
            <Button href="/contact">Request something similar &rarr;</Button>
          </div>
        </div>
      )}
    </div>
  );
}
