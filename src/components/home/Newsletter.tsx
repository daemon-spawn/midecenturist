'use client';

import { useState, type FormEvent } from 'react';
import { MaskLines } from '@/components/motion/MaskLines';
import { Reveal } from '@/components/motion/Reveal';
import { Button } from '@/components/ui/Button';

/** Newsletter sign-up. */
export function Newsletter() {
  const [joined, setJoined] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    // TODO: send the address to the mailing-list provider
    setJoined(true);
  };
  return (
    <section className="wrap newsletter">
      <Reveal className="label">(Never miss a piece)</Reveal>
      <MaskLines className="display display--lg" lines={['first to see', <span className="light" key="l">new arrivals.</span>]} />
      <Reveal as="p" className="lead lead--sm newsletter__lead">
        New pieces drop every week and the best ones go fast. Get them in your inbox before they hit Instagram.
      </Reveal>
      {joined ? (
        <p className="newsletter__done" role="status">
          you&apos;re on the list. see you at the next drop.
        </p>
      ) : (
        <Reveal>
          <form className="newsletter__form" onSubmit={submit}>
            <div>
              <label htmlFor="nl" className="field__label">
                Email address
              </label>
              <input id="nl" type="email" required placeholder="you@example.com" className="field" />
            </div>
            <Button type="submit">Subscribe &rarr;</Button>
          </form>
        </Reveal>
      )}
      <p className="note">No spam. Unsubscribe anytime.</p>
    </section>
  );
}
