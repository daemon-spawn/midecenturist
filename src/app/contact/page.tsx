import type { Metadata } from 'next';
import { Reveal } from '@/components/motion/Reveal';
import { ContactDetails } from '@/components/contact/ContactDetails';
import { ContactForm } from '@/components/contact/ContactForm';
import { Showroom } from '@/components/contact/Showroom';
import { PageHero } from '@/components/sections/PageHero';

export const metadata: Metadata = { title: 'Contact' };

export default function ContactPage() {
  return (
    <>
      <PageHero label="Get in touch" size="lg" lines={["let's shape your", <span className="light" key="l">next interior story.</span>]}>
        <Reveal as="p" onLoad delay={0.4} className="lead" style={{ marginTop: 48 }}>
          Whether it&apos;s an acquisition, a restoration, a sourcing request or a private showroom appointment, our
          team is here to help.
        </Reveal>
      </PageHero>
      <section className="wrap section section--flush-top">
        <div className="g2 ruled contact">
          <Reveal>
            <ContactDetails />
          </Reveal>
          <Reveal>
            <ContactForm />
          </Reveal>
        </div>
      </section>
      <Showroom />
    </>
  );
}
