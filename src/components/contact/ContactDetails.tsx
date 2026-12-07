import { Button } from '@/components/ui/Button';
import { site } from '@/data/site';

/** Phone, email, WhatsApp, hours and location as a simple list. */
export function ContactDetails() {
  const rows = [
    { k: 'Phone', v: <a href={site.phoneHref}><span className="ul">{site.phone}</span></a> },
    { k: 'Email', v: <a href={`mailto:${site.email}`}><span className="ul">{site.email}</span></a> },
    { k: 'WhatsApp Concierge', v: <a href={site.whatsapp}><span className="ul">{site.phone}</span></a> },
    { k: 'Hours', v: site.hours },
    { k: 'Location', v: site.location },
  ];
  return (
    <div>
      <h2 className="h2 h2--sm">
        contact <span className="light">details.</span>
      </h2>
      <dl className="rows">
        {rows.map((r) => (
          <div key={r.k}>
            <dt className="meta">{r.k}</dt>
            <dd>{r.v}</dd>
          </div>
        ))}
      </dl>
      <div className="actions" style={{ marginTop: 32 }}>
        <Button href={site.whatsapp}>WhatsApp us &rarr;</Button>
      </div>
      <div className="contact__socials">
        {site.socials.map((s) => (
          <a key={s.label} href={s.href}>
            {s.label}
          </a>
        ))}
      </div>
    </div>
  );
}
