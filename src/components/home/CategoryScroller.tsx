'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap';
import { SectionHead } from '@/components/sections/SectionHead';
import { Media } from '@/components/ui/Media';
import { categories } from '@/data/categories';
import { pad } from '@/lib/filterProducts';

/** "shop by category.": cards held in place while the page scroll moves them sideways. */
export function CategoryScroller() {
  const hold = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const h = hold.current;
    const t = track.current;
    if (!h || !t) return;
    if (prefersReducedMotion()) {
      h.style.overflowX = 'auto';
      return;
    }
    const dist = () => Math.max(0, t.scrollWidth - h.clientWidth);
    gsap.to(t, {
      x: () => -dist(),
      ease: 'none',
      scrollTrigger: {
        trigger: h,
        pin: true,
        anticipatePin: 1,
        scrub: 0.8,
        invalidateOnRefresh: true,
        start: () => (h.offsetHeight + 130 < window.innerHeight ? 'center center' : 'top 92px'),
        end: () => '+=' + (dist() + 300),
      },
    });
  });

  return (
    <section id="categories" className="wrap section section--flush-top">
      <SectionHead
        ruled
        title={
          <>
            shop by <span className="light">category.</span>
          </>
        }
        aside={<span className="label label--inline">({pad(categories.length)} categories)</span>}
      />
      <div ref={hold}>
        <div ref={track} className="cats">
          {categories.map((c, i) => (
            <Link key={c.slug} href={`/shop?category=${c.slug}`} className="cat" data-cursor="view">
              <div className="cat__img">
                <Media src={c.image} alt={c.name} label={c.name} tone={i % 2 ? 'var(--grey-3)' : 'var(--grey-2)'} sizes="360px" />
              </div>
              <div className="cat__body">
                <span className="label label--inline">
                  {pad(i + 1)} / {pad(categories.length)}
                </span>
                <div>
                  <h3>{c.name}</h3>
                  <p>{c.blurb}</p>
                </div>
                <span className="text-link">
                  <span className="ul">shop {c.name} &rarr;</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
