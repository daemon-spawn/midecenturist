'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap';
import { MaskLines } from '@/components/motion/MaskLines';
import { Reveal } from '@/components/motion/Reveal';
import { Button } from '@/components/ui/Button';
import { Media } from '@/components/ui/Media';
import { formatPrice, products } from '@/data/products';
import { pad } from '@/lib/filterProducts';

const slides = products.filter((p) => p.featured).slice(0, 4);
const tones = ['#DCDCDC', '#CBCBCB', '#E4E4E4', '#C4C4C4'];
const SLIDE_SECONDS = 5;

/** Homepage hero: headline, intro and a looping slideshow of featured pieces. */
export function Hero() {
  const [slide, setSlide] = useState(0);
  const prev = useRef(-1);
  const frame = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  const go = useCallback((step: number) => {
    setSlide((s) => {
      prev.current = s;
      return (s + step + slides.length) % slides.length;
    });
  }, []);

  // image wipes in from the bottom when the page opens
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.from(frame.current, { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.3, ease: 'power4.inOut', delay: 0.25 });
    gsap.from(frame.current!.querySelector('.hero__slides'), { scale: 1.3, duration: 1.6, ease: 'power4.out', delay: 0.25 });
  });

  // each new slide wipes over the last one
  useGSAP(
    () => {
      if (prefersReducedMotion() || prev.current < 0) return;
      const el = frame.current!.querySelectorAll<HTMLElement>('.hero__slide')[slide];
      gsap.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power4.inOut' });
      gsap.fromTo(el.firstElementChild, { scale: 1.25 }, { scale: 1, duration: 1.5, ease: 'power3.out' });
    },
    { dependencies: [slide] },
  );

  // loader bar fills, then the next slide loads; restarts on every change
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const tween = gsap.fromTo(
      bar.current,
      { scaleX: 0 },
      { scaleX: 1, duration: SLIDE_SECONDS, ease: 'none', onComplete: () => go(1) },
    );
    return () => {
      tween.kill();
    };
  }, [slide, go]);

  const cur = slides[slide];
  return (
    <section className="wrap hero">
      <MaskLines
        as="h1"
        onLoad
        delay={0.1}
        className="display display--xl"
        lines={['objects that', <span className="light" key="l">carry decades</span>, 'of story.']}
      />
      <div className="g2 hero__grid">
        <Reveal onLoad delay={0.5} className="hero__intro">
          <p className="lead">
            Mid-century sofas, teak sideboards and curated objects. Sourced, restored, and ready for your space.
          </p>
          <div className="actions">
            <Button href="/shop">Shop available pieces</Button>
            <Button href="/#categories" variant="outline">
              Browse rooms
            </Button>
          </div>
        </Reveal>

        <div ref={frame} className="hero__frame">
          <div className="hero__par" data-scroll data-scroll-speed="-0.06">
          <div className="hero__slides">
            {slides.map((p, i) => (
              <div
                key={p.id}
                className="hero__slide"
                style={{
                  zIndex: i === slide ? 2 : i === prev.current ? 1 : 0,
                  visibility: i === slide || i === prev.current ? 'visible' : 'hidden',
                }}
              >
                <Media src={p.image} alt={p.name} label={`featured piece ${pad(i + 1)}`} tone={tones[i]} sizes="66vw" />
              </div>
            ))}
          </div>
          </div>
          <div className="hero__card">
            <span className="meta hero__card-top">
              <span>Featured piece</span>
              <span>
                {pad(slide + 1)} / {pad(slides.length)}
              </span>
            </span>
            <Link href={`/product/${cur.slug}`} className="hero__card-name">
              {cur.name}
            </Link>
            <span className="hero__card-price">
              {cur.year} &middot; <strong>{formatPrice(cur)}</strong>
            </span>
            <div className="hero__card-nav">
              <button className="hb" aria-label="Previous featured piece" onClick={() => go(-1)}>
                &larr;
              </button>
              <button className="hb" aria-label="Next featured piece" onClick={() => go(1)}>
                &rarr;
              </button>
            </div>
            <div className="hero__bar">
              <div ref={bar} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
