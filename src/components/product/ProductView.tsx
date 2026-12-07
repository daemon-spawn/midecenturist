'use client';

import Link from 'next/link';
import { useStore } from '@/context/StoreContext';
import { MaskLines } from '@/components/motion/MaskLines';
import { Reveal } from '@/components/motion/Reveal';
import { AngleLoop } from '@/components/product/AngleLoop';
import { Media } from '@/components/ui/Media';
import { RollText } from '@/components/ui/RollText';
import { categoryName } from '@/data/categories';
import { formatPrice, type Product } from '@/data/products';

/** Product page: looping angles behind, details panel on top, one similar piece below. */
export function ProductView({ product: p, similar }: { product: Product; similar?: Product }) {
  const { inCart, toggleCart } = useStore();
  const gone = p.status !== 'Available';
  const added = inCart(p.id);

  return (
    <>
      <section className="product">
        <div className="product__band">
          <AngleLoop product={p} />
          <Link href="/shop" className="product__back text-link">
            <span className="ul">&larr; Back to shop</span>
          </Link>
          {/* the panel travels with the scroll until it meets the bottom of the band */}
          <div className="product__rail">
            <div className="product__panel">
              <MaskLines as="h1" onLoad delay={0.1} className="product__name" lines={[`${p.name.toLowerCase()}.`]} />
              <Reveal onLoad delay={0.3} as="p" className="product__desc">
                {p.description}
              </Reveal>
              <Reveal onLoad delay={0.4} className="product__details">
                <span className="meta">Details</span>
                <div>
                  {p.details.map((d) => (
                    <span key={d} className="tag">
                      {d}
                    </span>
                  ))}
                </div>
              </Reveal>
              <Reveal onLoad delay={0.5} className="product__price">
                <span>{formatPrice(p)}</span>
                <span className="meta">{p.status} &middot; one of one</span>
              </Reveal>
              <button className={`atc atc--arrow ${added ? 'in' : ''}`} disabled={gone} onClick={() => toggleCart(p.id)}>
                <RollText>{gone ? p.status : added ? 'In your cart' : 'Add to cart'}</RollText>
                <span aria-hidden="true">&rarr;</span>
              </button>
              <span className="note">Shipping &amp; collection: [YOUR DELIVERY TERMS]</span>
            </div>
          </div>
        </div>
      </section>

      {similar && (
        <section className="wrap similar">
          <Reveal>
            <h2 className="h2 h2--sm">
              shop other <span className="light">{categoryName(p.category)}.</span>
            </h2>
          </Reveal>
          <Reveal>
            <Link href={`/product/${similar.slug}`} className="similar__card" data-cursor="view">
              <div className="similar__img">
                <Media dark src={similar.image} alt={similar.name} label={`similar piece, ${similar.photo}`} sizes="440px" />
              </div>
              <div className="similar__label">
                <span className="meta">Similar piece</span>
                <span className="similar__name">
                  {similar.name} <i aria-hidden="true" />
                </span>
                <span className="similar__price">{formatPrice(similar)}</span>
              </div>
            </Link>
          </Reveal>
        </section>
      )}
    </>
  );
}
