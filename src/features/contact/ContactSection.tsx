'use client';

import emailjs from '@emailjs/browser';
import { useState, type FormEvent } from 'react';

import { Body, Button, Container, Heading, Label, Section } from '@/components';
import { focusRingClassName } from '@/lib/focus-ring';
import { cn } from '@/lib/utils';

import { contactModel } from './contact.constants';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

const fieldClassName = cn(
  'w-full border border-border bg-surface px-layout-md py-layout-sm font-sans text-body text-text placeholder:text-text-muted',
  focusRingClassName,
);

/** Provides the final, accessible EmailJS connection point. */
export function ContactSection() {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [error, setError] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus('error');
      setError('This contact form is not configured yet. Please try again later.');
      return;
    }

    setStatus('submitting');
    setError('');

    try {
      await emailjs.sendForm(serviceId, templateId, form, { publicKey });
      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
      setError('Your message could not be sent. Please try again later.');
    }
  }

  return (
    <Section aria-labelledby="contact-heading" id="contact">
      <Container size="content">
        <div className="max-w-2xl space-y-layout-xl">
          <header className="space-y-layout-sm">
            <Label>CONNECTION</Label>
            <Heading id="contact-heading">{contactModel.heading}</Heading>
            <Body variant="muted">{contactModel.statement}</Body>
          </header>
          <div className="flex flex-col gap-layout-sm sm:flex-row sm:flex-wrap">
            {contactModel.channels.map((channel) => (
              <a
                className="border border-border bg-surface px-layout-md py-layout-sm font-sans text-body text-accent underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                href={channel.href}
                key={channel.id}
                rel={channel.external ? 'noreferrer' : undefined}
                target={channel.external ? '_blank' : undefined}
              >
                {channel.label}
              </a>
            ))}
          </div>
          <form
            className="space-y-layout-md border-y border-border py-layout-xl"
            onSubmit={handleSubmit}
          >
            <div className="space-y-layout-xs">
              <label
                className="font-sans text-body font-medium text-text"
                htmlFor="contact-name"
              >
                Name
              </label>
              <input
                className={fieldClassName}
                id="contact-name"
                maxLength={100}
                name="user_name"
                required
                type="text"
              />
            </div>
            <div className="space-y-layout-xs">
              <label
                className="font-sans text-body font-medium text-text"
                htmlFor="contact-email"
              >
                Email
              </label>
              <input
                className={fieldClassName}
                id="contact-email"
                maxLength={254}
                name="user_email"
                required
                type="email"
              />
            </div>
            <div className="space-y-layout-xs">
              <label
                className="font-sans text-body font-medium text-text"
                htmlFor="contact-message"
              >
                Message
              </label>
              <textarea
                className={fieldClassName}
                id="contact-message"
                maxLength={5000}
                minLength={10}
                name="message"
                required
                rows={6}
              />
            </div>
            <Button disabled={status === 'submitting'} type="submit">
              {status === 'submitting' ? 'Sending message' : 'Send message'}
            </Button>
            {status === 'success' ? (
              <p aria-live="polite" className="text-body text-accent">
                Your message has been sent.
              </p>
            ) : null}
            {status === 'error' ? (
              <p aria-live="assertive" className="text-body text-error">
                {error}
              </p>
            ) : null}
          </form>
        </div>
      </Container>
    </Section>
  );
}
