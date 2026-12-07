'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';
import { RollText } from '@/components/ui/RollText';
import { pad } from '@/lib/filterProducts';

/** Fixed header: logo left, menu toggle centre, shop and cart right. */
export function Header() {
  const { cart, setCartOpen, menuOpen, setMenuOpen } = useStore();
  return (
    <header className="header">
      <div className="wrap header__row">
        <Link href="/" aria-label="midcenturist. home" className="header__logo" onClick={() => setMenuOpen(false)}>
          <Image src="/logo/mono-white.png" alt="" width={109} height={135} priority />
          <span className="header__wordmark">midcenturist.</span>
        </Link>
        <button className="hb header__menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span className={`hbl ${menuOpen ? 'on' : ''}`} aria-hidden="true">
            <i />
            <i />
          </span>
          <RollText>{menuOpen ? 'Close' : 'Menu'}</RollText>
        </button>
        <div className="header__right">
          <Link href="/shop" className="header__link" onClick={() => setMenuOpen(false)}>
            <RollText>Shop</RollText>
          </Link>
          <button
            className="hb"
            onClick={() => {
              setMenuOpen(false);
              setCartOpen(true);
            }}
          >
            <RollText>Cart ({pad(cart.length)})</RollText>
          </button>
        </div>
      </div>
    </header>
  );
}
