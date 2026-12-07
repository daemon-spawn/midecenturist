import type { ReactNode } from 'react';
import { Reveal } from '@/components/motion/Reveal';

/** Grey call-to-action band used at the foot of pages. */
export function ClosingBand({ title, text, children }: { title: ReactNode; text?: string; children: ReactNode }) {
  return (
    <section className="band">
      <Reveal className="wrap band__inner">
        <div>
          <h2 className="h2 h2--md">{title}</h2>
          {text && <p className="lead lead--sm">{text}</p>}
        </div>
        <div className="actions">{children}</div>
      </Reveal>
    </section>
  );
}
