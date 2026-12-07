import type { Metadata } from 'next';
import Link from 'next/link';
import { MaskLines } from '@/components/motion/MaskLines';
import { Parallax } from '@/components/motion/Parallax';
import { Reveal } from '@/components/motion/Reveal';
import { ClosingBand } from '@/components/sections/ClosingBand';
import { PageHero } from '@/components/sections/PageHero';
import { SectionHead } from '@/components/sections/SectionHead';
import { Button } from '@/components/ui/Button';
import { Media } from '@/components/ui/Media';

export const metadata: Metadata = { title: 'About' };

const values = [
  { name: 'integrity.', text: 'We believe in transparency and honesty.' },
  { name: 'excellence.', text: 'We pursue the highest standards in every restoration, ensuring each piece meets our exacting criteria for quality and beauty.' },
  { name: 'craftsmanship.', text: 'We restore with reverence. Original materials, traditional techniques, and an obsessive attention to detail define our process.' },
  { name: 'africanism.', text: "We celebrate African design heritage, honouring the continent's rich artisanal traditions and creative spirit in every piece we curate." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero label="About Midcenturist" lines={['midcentury', <span className="light" key="l">woodsmiths.</span>]}>
        <Reveal as="nav" onLoad delay={0.4} className="jump">
          <Link href="#story" className="text-link"><span className="ul">Our story &darr;</span></Link>
          <Link href="#philosophy" className="text-link"><span className="ul">Our philosophy &darr;</span></Link>
          <Link href="#mission" className="text-link"><span className="ul">Our mission &darr;</span></Link>
        </Reveal>
        <Parallax style={{ height: 600, marginTop: 40 }}>
          <Media src="/images/site/about.jpg" alt="Mid-century armchairs in the showroom" label="mid-century modern interior (about.jpg)" tone="#DCDCDC" />
        </Parallax>
      </PageHero>

      <section id="story" className="wrap section section--flush-top">
        <div className="g2 ruled">
          <div className="stack">
            <div>
              <Reveal className="label">(Our story)</Reveal>
              <MaskLines className="h2 h2--md" lines={['a curated midcentury', <span className="light" key="l">collectables house.</span>]} />
            </div>
            <Reveal as="p" className="lead">
              Midcenturist is a curated midcentury collectables house, and aspirational brand, dedicated to sourcing,
              restoration and offering timeless, collectable and iconic Mid-century, Danish, and Retro furniture and
              décor elements.
            </Reveal>
            <Reveal as="p" className="lead">
              We source far and wide for artful and elegant iconic design furniture pieces and home décor elements,
              with strong design heritage, solid structure and potential for full restoration, ensuring that each of
              the pieces meet our standards for practicality, longevity, comfort, and visual impact.
            </Reveal>
          </div>
          <Reveal>
            <Media src="/images/collection/collection-22.jpg" alt="Mid-century dining set" label="mid-century walnut dining set" style={{ height: 620 }} sizes="50vw" />
          </Reveal>
        </div>
      </section>

      <section id="philosophy" className="dark">
        <div className="wrap g2 section section--center">
          <Reveal>
            <Media dark src="/images/decor/decor-04.jpg" alt="Mid-century ceramic vessels" label="mid-century ceramic vessels" style={{ height: 560 }} sizes="50vw" />
          </Reveal>
          <div className="stack">
            <div>
              <Reveal className="label">(Our philosophy)</Reveal>
              <MaskLines
                className="h2 h2--md"
                lines={[
                  'honouring design pieces',
                  <span className="light" key="a">made in the middle</span>,
                  <span className="light" key="b">of the century.</span>,
                ]}
              />
            </div>
            <Reveal as="p" className="lead">
              To honour design pieces made in the middle of the century, through thoughtfully restoring them for the
              future.
            </Reveal>
            <Reveal as="p" className="lead">
              We believe we are Mid-century Woodsmiths, purely because we profoundly believe in the enduring value of
              good mid-century designs.
            </Reveal>
          </div>
        </div>
      </section>

      <section id="mission" className="wrap section">
        <div className="g2 g2--end">
          <div>
            <Reveal className="label">(Our mission)</Reveal>
            <MaskLines className="h2 h2--md" lines={['character-filled living', <span className="light" key="l">&amp; creative work spaces.</span>]} />
          </div>
          <Reveal as="p" className="lead">
            To enable our customers to create character-filled living and creative work spaces that perfectly blend
            simplicity, functionality and form.
          </Reveal>
        </div>
        <Reveal style={{ marginTop: 56 }}>
          <Parallax style={{ height: 560 }}>
            <Media src="/images/site/mision1.jpg" alt="Restored mid-century daybed" label="restored mid-century green velvet couch (mision1.jpg)" tone="#D6D6D6" />
          </Parallax>
        </Reveal>
      </section>

      <section id="values" className="wrap section section--flush-top">
        <SectionHead
          title={<>what we <span className="light">stand for.</span></>}
          aside={<span className="label label--inline">(Our core values)</span>}
        />
        <div className="values">
          {values.map((v, i) => (
            <Reveal key={v.name} className="g2 values__row">
              <div>
                <span className="label label--inline">0{i + 1}</span>
                <h3 style={{ fontWeight: i % 2 ? 300 : 500 }}>{v.name}</h3>
              </div>
              <p className="lead">{v.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <ClosingBand title={<>find a piece <span className="light">with a story.</span></>}>
        <Button href="/shop">Shop available pieces</Button>
        <Button href="/contact" variant="outline">Contact us</Button>
      </ClosingBand>
    </>
  );
}
