import type { Metadata } from 'next';
import { ClosingBand } from '@/components/sections/ClosingBand';
import { PageHero } from '@/components/sections/PageHero';
import { SoldGallery } from '@/components/sold/SoldGallery';
import { Button } from '@/components/ui/Button';
import { soldPieces } from '@/data/sold';

export const metadata: Metadata = { title: 'Sold archive' };

export default function SoldPage() {
  return (
    <>
      <PageHero split label="Pieces that found their home" size="lg" lines={['sold', <span className="light" key="l">archive.</span>]}>
        <p className="lead">
          Every piece here has already found its home. Browse what has passed through our hands, and if something
          catches your eye, tell us and we&apos;ll look for one like it.
        </p>
      </PageHero>
      <section className="wrap section section--flush-top">
        <SoldGallery pieces={soldPieces} />
      </section>
      <ClosingBand
        title={<>missed <span className="light">the one you wanted?</span></>}
        text="Tell us what you're after and we'll keep an eye out, or see what's available right now."
      >
        <Button href="/contact">Request a piece</Button>
        <Button href="/shop" variant="outline">Shop available pieces</Button>
      </ClosingBand>
    </>
  );
}
