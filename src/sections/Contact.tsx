import { AnimatePresence, motion } from 'framer-motion';
import { Copy, Download, Loader2, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { profile } from '../data/profile';
import { useSite } from '../lib/site-context';
import { publicUrl } from '../lib/utils';
import { Reveal } from '../motion/Reveal';
import { Button } from '../components/ui/Button';
import { Section } from '../components/ui/Section';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SocialIcon } from '../components/ui/SocialIcon';

type Field = 'name' | 'email' | 'message';
type Errors = Partial<Record<Field, string>>;
type Status = 'idle' | 'sending' | 'sent' | 'mailto' | 'error';

const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID as string | undefined;

function validate(v: Record<Field, string>): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim()))
    e.email = 'Please enter a valid email address.';
  if (v.message.trim().length < 10) e.message = 'Please write at least 10 characters.';
  return e;
}

/** Animated success state: a circle and checkmark that draw themselves. */
function SuccessMark() {
  return (
    <svg viewBox="0 0 52 52" className="h-16 w-16" aria-hidden="true">
      <motion.circle
        cx="26"
        cy="26"
        r="24"
        fill="none"
        className="stroke-success"
        strokeWidth="2.5"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.5 }}
      />
      <motion.path
        d="M15 27 l7 7 l15 -16"
        fill="none"
        className="stroke-success"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.4, delay: 0.45 }}
      />
    </svg>
  );
}

export function Contact() {
  const { copyEmail } = useSite();
  const [values, setValues] = useState<Record<Field, string>>({ name: '', email: '', message: '' });
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [status, setStatus] = useState<Status>('idle');
  const errors = validate(values);
  const show = (f: Field) => (touched[f] ? errors[f] : undefined);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setTouched({ name: true, email: true, message: true });
    if (Object.keys(errors).length) {
      const first = (['name', 'email', 'message'] as Field[]).find((f) => errors[f]);
      if (first) form.querySelector<HTMLElement>(`#contact-${first}`)?.focus();
      return;
    }
    // Honeypot: real people never fill the hidden "company" field.
    if ((new FormData(form).get('company') as string)?.length) {
      setStatus('sent');
      return;
    }

    if (!FORMSPREE_ID) {
      const subject = encodeURIComponent(`Portfolio enquiry from ${values.name}`);
      const body = encodeURIComponent(`${values.message}\n\n${values.name}\n${values.email}`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus('mailto');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      });
      setStatus(res.ok ? 'sent' : 'error');
    } catch {
      setStatus('error');
    }
  };

  const input = (f: Field, label: string, type = 'text', autoComplete?: string) => {
    const err = show(f);
    const common = {
      id: `contact-${f}`,
      name: f,
      placeholder: ' ',
      value: values[f],
      'aria-invalid': err ? true : undefined,
      'aria-describedby': err ? `contact-${f}-error` : undefined,
      onChange: (ev: { target: { value: string } }) =>
        setValues((v) => ({ ...v, [f]: ev.target.value })),
      onBlur: () => setTouched((t) => ({ ...t, [f]: true })),
      required: true,
    };
    return (
      <div className="field">
        {f === 'message' ? (
          <textarea {...common} rows={5} className="resize-y" />
        ) : (
          <input {...common} type={type} autoComplete={autoComplete} />
        )}
        <label htmlFor={`contact-${f}`}>{label}</label>
        <AnimatePresence>
          {err && (
            <motion.p
              id={`contact-${f}-error`}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-1.5 text-xs text-danger"
            >
              {err}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    );
  };

  const done = status === 'sent' || status === 'mailto';

  return (
    <Section id="contact">
      <SectionHeader copy={profile.sections.contact} id="contact-title" />
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="flex flex-col gap-6">
          <p className="max-w-md leading-relaxed text-muted">{profile.contact.text}</p>

          <div className="card flex flex-wrap items-center justify-between gap-3 p-4">
            <a
              href={`mailto:${profile.email}`}
              className="break-all font-mono text-sm text-ink hover:text-accent-ink"
            >
              {profile.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-raised px-3 py-2 text-xs text-muted transition-colors hover:border-accent/60 hover:text-ink"
            >
              <Copy className="h-3.5 w-3.5" aria-hidden="true" /> Copy email
            </button>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button href={`mailto:${profile.email}`}>
              <Send className="h-4 w-4" aria-hidden="true" /> Send Email
            </Button>
            <Button
              variant="ghost"
              href={profile.socials.find((s) => s.key === 'linkedin')!.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <SocialIcon k="linkedin" /> Connect on LinkedIn
            </Button>
            <Button variant="ghost" href={publicUrl(profile.cvPath)} download>
              <Download className="h-4 w-4" aria-hidden="true" /> Download CV
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="card relative overflow-hidden p-6 md:p-8">
          <AnimatePresence mode="wait">
            {done ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex min-h-[340px] flex-col items-center justify-center gap-4 text-center"
                role="status"
              >
                <SuccessMark />
                <p className="font-display text-xl font-semibold">
                  {status === 'sent'
                    ? 'Message sent. Thank you!'
                    : 'Your email app should now be open.'}
                </p>
                <p className="max-w-sm text-sm text-muted">
                  {status === 'sent'
                    ? 'I will get back to you as soon as I can.'
                    : `If nothing opened, write to ${profile.email}.`}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStatus('idle');
                    setValues({ name: '', email: '', message: '' });
                    setTouched({});
                  }}
                  className="text-sm text-accent-ink underline-offset-4 hover:underline"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                noValidate
                onSubmit={onSubmit}
                exit={{ opacity: 0 }}
                className="space-y-4"
                aria-label="Contact form"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  {input('name', 'Your name', 'text', 'name')}
                  {input('email', 'Your email', 'email', 'email')}
                </div>
                {input('message', 'Message')}
                {/* Honeypot (hidden from people and assistive tech) */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-company">Company</label>
                  <input id="contact-company" name="company" tabIndex={-1} autoComplete="off" />
                </div>
                {status === 'error' && (
                  <p role="alert" className="text-sm text-danger">
                    Something went wrong. Please email me directly at {profile.email}.
                  </p>
                )}
                <Button type="submit" disabled={status === 'sending'} className="w-full sm:w-auto">
                  {status === 'sending' ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Send className="h-4 w-4" aria-hidden="true" />
                  )}
                  {status === 'sending' ? 'Sending…' : 'Send message'}
                </Button>
                {!FORMSPREE_ID && (
                  <p className="text-xs text-muted">
                    This opens your email app with the message filled in.
                  </p>
                )}
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </Section>
  );
}
