'use client';

import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { Dropdown } from '@/components/ui/Dropdown';
import { enquiryTopics } from '@/data/site';

const topics = enquiryTopics.map((t) => ({ value: t, label: t }));

/** Enquiry form: name, email, subject (required) and message. */
export function ContactForm() {
  const [subject, setSubject] = useState('');
  const [missing, setMissing] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!subject) return setMissing(true);
    // TODO: post the form to your email service or API route
    // const data = Object.fromEntries(new FormData(e.currentTarget)); data.subject = subject;
    setSent(true);
  };

  return (
    <div>
      <h2 className="h2 h2--sm">
        send your <span className="light">enquiry.</span>
      </h2>
      {sent ? (
        <p className="form__done" role="status">
          thank you. your enquiry is with us, and we&apos;ll respond as soon as possible.
        </p>
      ) : (
        <>
          <p className="lead lead--sm">Fill in the form and we&apos;ll respond as soon as possible.</p>
          <form className="form" onSubmit={submit}>
            <div>
              <label htmlFor="cn" className="field__label">Name</label>
              <input id="cn" name="name" type="text" autoComplete="name" required className="field" />
            </div>
            <div>
              <label htmlFor="ce" className="field__label">Email</label>
              <input id="ce" name="email" type="email" autoComplete="email" required className="field" />
            </div>
            <div>
              <Dropdown
                variant="field"
                label="Subject *"
                showLabel
                placeholder="Select a topic"
                value={subject}
                options={topics}
                onChange={(v) => {
                  setSubject(v);
                  setMissing(false);
                }}
              />
              {missing && (
                <p className="form__error" role="alert">
                  Please select a topic.
                </p>
              )}
            </div>
            <div>
              <label htmlFor="cm" className="field__label">Message</label>
              <textarea id="cm" name="message" rows={4} required className="field field--area" />
            </div>
            <div>
              <Button type="submit">Send message &rarr;</Button>
            </div>
          </form>
        </>
      )}
    </div>
  );
}
