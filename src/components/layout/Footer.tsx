'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap';
import { categories } from '@/data/categories';
import { site } from '@/data/site';

const shopLinks = [
  { label: 'New Arrivals', href: '/shop' },
  { label: 'Available Items', href: '/shop' },
  { label: 'Coming Soon', href: '/shop' },
  { label: 'On Sale', href: '/shop' },
  { label: 'Sold Items', href: '/sold' },
];
// TODO: Shipping, Returns and FAQ pages are not built yet; they point at Contact for now.
const supportLinks = [
  { label: 'Shipping & Collection', href: '/contact' },
  { label: 'Returns Policy', href: '/contact' },
  { label: 'FAQ', href: '/contact' },
  { label: 'About Us', href: '/about' },
  { label: 'Contact Us', href: '/contact' },
];

export function Footer() {
  const big = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.from(big.current, {
      yPercent: 55,
      ease: 'none',
      scrollTrigger: { trigger: big.current, start: 'top bottom', end: 'bottom bottom', scrub: true },
    });
  });

  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <div className="g4 footer__cols">
          <div className="footer__brand">
            <Image src="/logo/lockup-white.png" alt="midcenturist. Midcentury | Danish | Retro" width={332} height={220} />
            <a href={`mailto:${site.email}`}>
              <span className="ul">{site.email}</span>
            </a>
            <div className="footer__socials">
              {site.socials.map((s) => (
                <a key={s.label} href={s.href}>
                  {s.label}
                </a>
              ))}
            </div>
          </div>
          <FooterColumn title="Shop" links={shopLinks} />
          <FooterColumn title="Categories" links={categories.map((c) => ({ label: c.name, href: `/shop?category=${c.slug}` }))} />
          <FooterColumn title="Support" links={supportLinks} />
        </div>
        <div ref={big} className="footer__big" aria-hidden="true">
          midcenturist.
        </div>
        <div className="footer__base">
          <span>&copy; {new Date().getFullYear()} {site.legalName}. All rights reserved.</span>
          <span>Powered by Astro Technologies</span>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <strong className="footer__title">{title}</strong>
      {links.map((l) => (
        <Link key={l.label} href={l.href} className="footer__link">
          {l.label}
        </Link>
      ))}
    </div>
  );
}
