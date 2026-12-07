'use client';

import { useStore } from '@/context/StoreContext';
import { useLockScroll } from '@/components/layout/SmoothScroll';
import { Button } from '@/components/ui/Button';
import { Media } from '@/components/ui/Media';
import { products, formatPrice } from '@/data/products';
import { categoryName } from '@/data/categories';
import { pad } from '@/lib/filterProducts';

/** Cart panel that slides in from the right. */
export function CartDrawer() {
  const { cart, toggleCart, cartOpen, setCartOpen } = useStore();
  useLockScroll(cartOpen);
  const items = products.filter((p) => cart.includes(p.id));
  const close = () => setCartOpen(false);

  return (
    <>
      <button className={`backdrop ${cartOpen ? 'on' : ''}`} aria-label="Close cart" tabIndex={-1} onClick={close} />
      <aside className={`drawer ${cartOpen ? 'on' : ''}`} aria-label="Cart" aria-hidden={!cartOpen} data-lenis-prevent>
        <div className="drawer__head">
          <span className="drawer__title">cart ({pad(cart.length)})</span>
          <button className="hb" onClick={close}>
            <span className="ul">Close</span>
          </button>
        </div>

        {items.length === 0 ? (
          <div className="drawer__empty">
            <p>Your cart is empty at the moment. Every piece here is one of one, so find yours before someone else does.</p>
            <Button href="/shop" onClick={close}>
              Continue shopping
            </Button>
          </div>
        ) : (
          <>
            <div className="drawer__list">
              {items.map((p) => (
                <div className="drawer__item" key={p.id}>
                  <Media src={p.image} alt={p.name} label="" className="drawer__thumb" sizes="80px" />
                  <div className="drawer__meta">
                    <strong>{p.name}</strong>
                    <span className="meta">
                      {categoryName(p.category)} &middot; {p.year}
                    </span>
                    <span>{formatPrice(p)}</span>
                  </div>
                  <button className="hb" onClick={() => toggleCart(p.id)}>
                    <span className="ul">Remove</span>
                  </button>
                </div>
              ))}
            </div>
            <div className="drawer__foot">
              <span className="note">Shipping &amp; collection: [YOUR DELIVERY TERMS]</span>
              {/* TODO: connect to the real checkout */}
              <Button href="/contact" onClick={close}>
                Checkout &rarr;
              </Button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
