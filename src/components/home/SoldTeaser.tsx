import { Reveal } from '@/components/motion/Reveal';
import { Button } from '@/components/ui/Button';
import { Media } from '@/components/ui/Media';

/** Homepage pointer to the sold archive. */
export function SoldTeaser() {
  return (
    <section className="band">
      <div className="wrap g2 sold-teaser">
        <Reveal>
          <div className="label">(Sold archive)</div>
          <h2 className="h2 h2--md">
            pieces that found <span className="light">their home.</span>
          </h2>
          <p className="lead lead--sm">
            Browse what has sold to see the kind of pieces we find. Spotted one you missed? Tell us and we&apos;ll keep
            an eye out.
          </p>
          <div className="actions">
            <Button href="/sold">View sold archive</Button>
            <Button href="/contact" variant="outline">
              Request a piece
            </Button>
          </div>
        </Reveal>
        <Reveal className="g3 sold-teaser__thumbs">
          <Media src="/images/suede-chairs/suede-chairs-08.jpg" alt="Sold velvet club chair" label="sold" tone="#DCDCDC" style={{ height: 260 }} sizes="20vw" />
          <Media src="/images/collection/collection-04.jpg" alt="Sold dining table and chairs" label="sold" tone="#CFCFCF" style={{ height: 360 }} sizes="20vw" />
          <Media src="/images/office-couch/office-couch-05.jpg" alt="Sold tufted sofa" label="sold" tone="#DCDCDC" style={{ height: 300 }} sizes="20vw" />
        </Reveal>
      </div>
    </section>
  );
}
