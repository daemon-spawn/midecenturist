'use client';

import Link from 'next/link';
import { useStore } from '@/context/StoreContext';
import { useLockScroll } from '@/components/layout/SmoothScroll';
import { nav, site } from '@/data/site';

/** Full-screen menu that wipes down from the header. */
export function MenuOverlay() {
  const { menuOpen, setMenuOpen } = useStore();
  useLockScroll(menuOpen);
  const close = () => setMenuOpen(false);
  return (
    <div className={`menu ${menuOpen ? 'on' : ''}`} aria-hidden={!menuOpen}>
      <div className="wrap menu__inner">
        <nav aria-label="Main menu" className="menu__nav">
          {nav.map((item, i) => (
            <Link key={item.href} href={item.href} className="ln" onClick={close} tabIndex={menuOpen ? 0 : -1}>
              <span style={{ fontWeight: i % 2 ? 300 : 500 }}>{item.label}</span>
            </Link>
          ))}
        </nav>
        <div className="menu__foot">
          <a href={`mailto:${site.email}`} tabIndex={menuOpen ? 0 : -1}>
            <span className="ul">{site.email}</span>
          </a>
          <span className="menu__socials">
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} tabIndex={menuOpen ? 0 : -1}>
                {s.label}
              </a>
            ))}
          </span>
        </div>
      </div>
    </div>
  );
}
