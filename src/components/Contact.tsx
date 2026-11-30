import { useState, type FormEvent } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Info,
  Mail,
  MapPin,
  Phone,
  Send,
  User,
} from 'lucide-react';
import type { ContactDetails } from '../types/portfolio';
import { Reveal } from './ui/Reveal';
import { SectionContainer } from './ui/SectionContainer';

interface ContactProps {
  index: string;
  surface: 'primary' | 'secondary';
  contact: ContactDetails;
  enableForm: boolean;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact({
  index,
  surface,
  contact,
  enableForm,
}: ContactProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [error, setError] = useState<string>('');
  const [lastDraftText, setLastDraftText] = useState<string>('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const inputBg = surface === 'secondary' ? 'bg-[#101010]' : 'bg-[#000000]';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyDraft = async () => {
    if (!lastDraftText) return;
    try {
      await navigator.clipboard.writeText(lastDraftText);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2000);
    } catch {
      setCopiedDraft(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const cleanName = form.name.replace(/[\r\n]+/g, ' ').trim();
    const cleanEmail = form.email.replace(/[\r\n]+/g, '').trim();
    const cleanSubject = form.subject.replace(/[\r\n]+/g, ' ').trim();
    const cleanMessage = form.message.trim();

    if (!cleanName || !cleanEmail || !cleanMessage) {
      setError('Please complete your name, email address, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (cleanMessage.length > 3000) {
      setError('Message must be 3000 characters or fewer.');
      return;
    }

    setError('');
    setSubmitted(true);

    const subjectLine = cleanSubject || `Portfolio Inquiry from ${cleanName}`;
    const bodyPlain = `Name: ${cleanName}\nEmail: ${cleanEmail}\nSubject: ${subjectLine}\n\n${cleanMessage}`;
    setLastDraftText(bodyPlain);

    const subjectText = encodeURIComponent(subjectLine);
    const bodyText = encodeURIComponent(
      `Name: ${cleanName}\nEmail: ${cleanEmail}\n\n${cleanMessage}`,
    );
    window.location.href = `mailto:${contact.email}?subject=${subjectText}&body=${bodyText}`;

    setForm(INITIAL_FORM);
  };

  return (
    <SectionContainer
      id="contact"
      index={index}
      title="Contact"
      subtitle="Direct coordinates for recruiters, engineering teams, and collaborations."
      surface={surface}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <Reveal
          className={
            enableForm
              ? 'lg:col-span-5 space-y-6'
              : 'lg:col-span-12 space-y-6'
          }
        >
          <div className="space-y-3">
            <h3 className="font-display text-2xl font-semibold text-[#FEEDCA]">
              Get in Touch
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-[#C7BBAA]">
              {contact.availability}
            </p>
          </div>

          <div className="divide-y divide-[#FEEDCA]/10 border-y border-[#FEEDCA]/10">
            <div className="py-4 flex items-start gap-3">
              <User
                className="mt-0.5 h-4 w-4 shrink-0 text-[#FF2400]"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs tracking-[0.12em] uppercase text-[#C7BBAA]/75">
                  Name
                </p>
                <p className="mt-1 text-sm text-[#FEEDCA]">{contact.name}</p>
              </div>
            </div>

            <div className="py-4 flex items-start gap-3">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-[#FF2400]"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs tracking-[0.12em] uppercase text-[#C7BBAA]/75">
                  Location
                </p>
                <p className="mt-1 text-sm text-[#FEEDCA]">{contact.location}</p>
              </div>
            </div>

            <div className="py-4 flex items-start gap-3">
              <Phone
                className="mt-0.5 h-4 w-4 shrink-0 text-[#FF2400]"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs tracking-[0.12em] uppercase text-[#C7BBAA]/75">
                  Phone
                </p>
                <a
                  href={contact.phoneHref}
                  className="mt-1 inline-flex min-h-[32px] items-center font-mono-tabular text-sm text-[#FEEDCA] transition-colors hover:text-[#FF4F00]"
                >
                  {contact.phone}
                </a>
              </div>
            </div>

            <div className="py-4 flex items-start justify-between gap-3">
              <div className="flex items-start gap-3 min-w-0">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#FF2400]"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-xs tracking-[0.12em] uppercase text-[#C7BBAA]/75">
                    Email
                  </p>
                  <a
                    href={contact.emailHref}
                    className="mt-1 inline-flex min-h-[32px] items-center truncate text-sm text-[#FEEDCA] transition-colors hover:text-[#FF4F00]"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex min-h-[36px] items-center gap-1.5 border border-[#FEEDCA]/15 px-3 py-1.5 text-xs text-[#C7BBAA] transition-colors hover:border-[#FF4F00] hover:text-[#FEEDCA] whitespace-nowrap shrink-0"
              >
                {copiedEmail ? (
                  <>
                    <Check
                      className="h-3.5 w-3.5 text-[#FF4F00]"
                      aria-hidden="true"
                    />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {contact.githubUrl && (
            <div className="pt-1">
              <p className="text-xs tracking-[0.12em] uppercase text-[#C7BBAA]/75 mb-2">
                GitHub
              </p>
              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-2 text-sm text-[#FEEDCA] transition-colors hover:text-[#FF4F00]"
              >
                <span>{contact.githubLabel}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          )}
        </Reveal>

        {enableForm && (
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-[#171311] border border-[#FEEDCA]/10 p-6 sm:p-8 space-y-5"
            >
              <div className="flex items-start gap-2.5 border-b border-[#FEEDCA]/10 pb-4 text-xs leading-relaxed text-[#C7BBAA]">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4F00]"
                  aria-hidden="true"
                />
                <p>
                  No server-side email endpoint is configured yet. Submitting
                  opens your default email app pre-addressed to{' '}
                  <span className="text-[#FEEDCA]">{contact.email}</span> (ready
                  for Formspree, EmailJS, or a backend API route).
                </p>
              </div>

              {submitted && (
                <div
                  role="status"
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-[#FF4F00]/40 bg-[#101010] p-4 text-sm text-[#FEEDCA]"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4F00]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium">Mail client triggered</p>
                      <p className="mt-1 text-xs text-[#C7BBAA]">
                        If no mail app opened, email{' '}
                        <a
                          href={contact.emailHref}
                          className="text-[#FEEDCA] underline underline-offset-4"
                        >
                          {contact.email}
                        </a>{' '}
                        or copy your drafted message.
                      </p>
                    </div>
                  </div>

                  {lastDraftText && (
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex min-h-[36px] items-center gap-1.5 self-start sm:self-center border border-[#FEEDCA]/20 px-3 py-1.5 text-xs text-[#FEEDCA] transition-colors hover:border-[#FF4F00] whitespace-nowrap shrink-0"
                    >
                      {copiedDraft ? (
                        <>
                          <Check
                            className="h-3.5 w-3.5 text-[#FF4F00]"
                            aria-hidden="true"
                          />
                          <span>Draft Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Draft</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="border border-[#FF2400]/60 bg-[#101010] p-3.5 text-xs text-[#FEEDCA]"
                >
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs tracking-[0.12em] uppercase text-[#C7BBAA] mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    maxLength={120}
                    required
                    value={form.name}
                    onChange={(e) => {
                      setSubmitted(false);
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                    }}
                    placeholder="Your full name"
                    className={`w-full border border-[#FEEDCA]/15 ${inputBg} px-4 py-3 text-sm text-[#FEEDCA] placeholder:text-[#C7BBAA]/45 transition-colors focus:border-[#FF4F00] focus:outline-none`}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs tracking-[0.12em] uppercase text-[#C7BBAA] mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={160}
                    required
                    value={form.email}
                    onChange={(e) => {
                      setSubmitted(false);
                      setForm((prev) => ({ ...prev, email: e.target.value }));
                    }}
                    placeholder="you@example.com"
                    className={`w-full border border-[#FEEDCA]/15 ${inputBg} px-4 py-3 text-sm text-[#FEEDCA] placeholder:text-[#C7BBAA]/45 transition-colors focus:border-[#FF4F00] focus:outline-none`}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs tracking-[0.12em] uppercase text-[#C7BBAA] mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  maxLength={160}
                  value={form.subject}
                  onChange={(e) => {
                    setSubmitted(false);
                    setForm((prev) => ({ ...prev, subject: e.target.value }));
                  }}
                  placeholder="Role inquiry or collaboration"
                  className={`w-full border border-[#FEEDCA]/15 ${inputBg} px-4 py-3 text-sm text-[#FEEDCA] placeholder:text-[#C7BBAA]/45 transition-colors focus:border-[#FF4F00] focus:outline-none`}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs tracking-[0.12em] uppercase text-[#C7BBAA] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  maxLength={3000}
                  required
                  value={form.message}
                  onChange={(e) => {
                    setSubmitted(false);
                    setForm((prev) => ({ ...prev, message: e.target.value }));
                  }}
                  placeholder="Write your message..."
                  className={`w-full resize-y border border-[#FEEDCA]/15 ${inputBg} px-4 py-3 text-sm text-[#FEEDCA] placeholder:text-[#C7BBAA]/45 transition-colors focus:border-[#FF4F00] focus:outline-none`}
                />
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <a
                  href={contact.emailHref}
                  className="text-xs text-[#C7BBAA]/85 hover:text-[#FEEDCA] transition-colors"
                >
                  Direct: {contact.email}
                </a>

                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center gap-2 bg-[#FF2400] px-6 py-3 text-xs font-semibold tracking-[0.1em] uppercase text-[#FEEDCA] transition-colors duration-150 hover:bg-[#FF4F00] whitespace-nowrap shrink-0"
                >
                  <span>Open Email Draft</span>
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </form>
          </Reveal>
        )}
      </div>
    </SectionContainer>
  );
}
