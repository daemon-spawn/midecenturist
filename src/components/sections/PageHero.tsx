import type { ReactNode } from 'react';
import { MaskLines } from '@/components/motion/MaskLines';
import { Reveal } from '@/components/motion/Reveal';

type Props = {
  /** Small bracketed label above the title. */
  label: string;
  /** Title lines; each rises into view on load. */
  lines: ReactNode[];
  /** `xl` for short titles, `lg` for longer ones. */
  size?: 'xl' | 'lg';
  /** Intro copy, links or media shown under (or beside, with `split`) the title. */
  children?: ReactNode;
  split?: boolean;
};

/** Opening block shared by the About, Shop, Contact and Sold pages. */
export function PageHero({ label, lines, size = 'xl', children, split }: Props) {
  const title = (
    <div>
      <Reveal onLoad className="label">
        ({label})
      </Reveal>
      <MaskLines as="h1" onLoad delay={0.1} className={`display display--${size}`} lines={lines} />
    </div>
  );
  return (
    <section className="wrap page-hero">
      {split ? (
        <div className="g2 page-hero__split">
          {title}
          <Reveal onLoad delay={0.4}>
            {children}
          </Reveal>
        </div>
      ) : (
        <>
          {title}
          {children}
        </>
      )}
    </section>
  );
}
