import { MaskLines } from '@/components/motion/MaskLines';
import { Parallax } from '@/components/motion/Parallax';
import { Reveal } from '@/components/motion/Reveal';
import { Button } from '@/components/ui/Button';
import { Media } from '@/components/ui/Media';
import { site } from '@/data/site';

/** Black "Visit our showroom" section. */
export function Showroom() {
  return (
    <section className="dark">
      <div className="wrap g2 showroom">
        <div className="showroom__copy">
          <div>
            <Reveal className="label">(Visit our showroom)</Reveal>
            <MaskLines className="h2 h2--md" lines={['johannesburg,', <span className="light" key="l">south africa.</span>]} />
          </div>
          <Reveal as="p" className="lead lead--sm">
            Viewings by appointment. Call or WhatsApp us to book a time to see pieces in person.
          </Reveal>
          <Reveal className="actions">
            <Button href={site.whatsapp} variant="light">WhatsApp us &rarr;</Button>
            <Button href={site.phoneHref} variant="outline-light">Call {site.phone}</Button>
          </Reveal>
        </div>
        <Reveal>
          <Parallax style={{ height: 480 }}>
            <Media dark src="/images/oldschool-chairs/oldschool-chairs-08.jpg" alt="Lounge chairs in the Midcenturist showroom" label="showroom" sizes="50vw" />
          </Parallax>
        </Reveal>
      </div>
    </section>
  );
}
