import { useState, type FormEvent } from 'react';
import { Mail, MapPin, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import PageMeta from '@/components/PageMeta';
import ScrollReveal from '@/components/ScrollReveal';

interface Errors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmissionChannel = 'email' | 'whatsapp';

const CONTACT_EMAIL = 'contact@rez1.in';
const WHATSAPP_NUMBER = '917338869230';
const WHATSAPP_DISPLAY = '+91 73388 69230';
const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.96L0 24l6.31-1.65a11.85 11.85 0 0 0 5.75 1.47h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.44Zm-8.46 18.33h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.28c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.9-9.91 9.9Zm5.43-7.41c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

export default function Contact() {
  const [values, setValues] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submittedChannel, setSubmittedChannel] = useState<SubmissionChannel | null>(null);
  const [lastActionUrl, setLastActionUrl] = useState<string>('');

  const update = (field: keyof typeof values, val: string) => {
    setValues((v) => ({ ...v, [field]: val }));
    setErrors((e) => ({ ...e, [field]: undefined }));
    setSubmittedChannel(null);
  };

  const validate = (): Errors => {
    const next: Errors = {};
    if (!values.name.trim()) next.name = 'Please enter your name.';
    if (!values.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!emailPattern.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim()) next.subject = 'Please enter a subject.';
    if (!values.message.trim()) {
      next.message = 'Please enter a message.';
    } else if (values.message.trim().length < 10) {
      next.message = 'Your message is a little short — a few more words help us respond well.';
    }
    return next;
  };

  const buildFormattedBody = () =>
    [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      `Subject: ${values.subject.trim()}`,
      '',
      values.message.trim(),
    ].join('\n');

  const handleSend = (channel: SubmissionChannel) => {
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const body = buildFormattedBody();

    if (channel === 'whatsapp') {
      const whatsappUrl = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(body)}`;
      setLastActionUrl(whatsappUrl);
      setSubmittedChannel('whatsapp');
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      values.subject.trim()
    )}&body=${encodeURIComponent(body)}`;
    setLastActionUrl(mailtoUrl);
    setSubmittedChannel('email');
    window.location.href = mailtoUrl;
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleSend('email');
  };

  const fieldClass = (hasError?: string) =>
    `mt-2 w-full rounded-xl border bg-white px-4 py-3 text-[14.5px] text-ink placeholder:text-taupe/60 outline-none transition-colors duration-200 focus:border-sage ${
      hasError ? 'border-terracotta' : 'border-espresso/15 hover:border-espresso/30'
    }`;

  return (
    <>
      <PageMeta
        title="Contact - REZ1"
        description="Get in touch with the REZ1 team. Send a message about the platform, the customer experience or the salon owner experience."
        path="/contact"
      />

      <section className="rz-frame relative bg-espresso text-ivory">
        <div
          className="pointer-events-none absolute -left-24 top-0 h-[380px] w-[380px] rounded-full bg-sage/10 blur-[110px]"
          aria-hidden
        />
        <div className="shell relative pb-section pt-32 md:pt-36">
          <div className="max-w-2xl">
            <p className="eyebrow text-sage rz-fade-up">
              <span className="eyebrow-line bg-sage" aria-hidden />
              Contact
            </p>
            <h1
              className="rz-fade-up rz-delay-1 mt-5 text-[clamp(1.75rem,4vw,2.875rem)] font-bold text-ivory"
              style={{ lineHeight: 1.18 }}
            >
              Let&apos;s talk.
            </h1>
            <p className="rz-fade-up rz-delay-2 mt-5 max-w-xl text-[15px] leading-relaxed text-ivory/70 md:text-[16.5px]">
              Whether you are a customer with a question or a salon owner
              curious about REZ1, we would like to hear from you.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-ivory">
        <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          {/* Side info */}
          <ScrollReveal>
            <h2 className="text-[clamp(1.25rem,2.6vw,1.625rem)] font-bold">
              Reach the REZ1 team
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-taupe">
              Send a message using the form and the team will get back to you.
              No question about the platform is too small.
            </p>
            <ul className="mt-8 space-y-5">
              <li className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-espresso shadow-sm ring-1 ring-espresso/10">
                  <Mail size={17} aria-hidden />
                </span>
                <div>
                  <p className="font-heading text-[14px] font-bold">Email</p>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="link-underline mt-0.5 text-[13.5px] font-medium leading-relaxed text-espresso transition-colors hover:text-sage-deep"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#1E9E52] shadow-sm ring-1 ring-espresso/10">
                  <WhatsAppIcon size={18} />
                </span>
                <div>
                  <p className="font-heading text-[14px] font-bold">WhatsApp</p>
                  <a
                    href={WHATSAPP_BASE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline mt-0.5 text-[13.5px] font-medium leading-relaxed text-espresso transition-colors hover:text-[#1E9E52]"
                  >
                    {WHATSAPP_DISPLAY}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-espresso shadow-sm ring-1 ring-espresso/10">
                  <MapPin size={17} aria-hidden />
                </span>
                <div>
                  <p className="font-heading text-[14px] font-bold">Location</p>
                  <p className="mt-0.5 text-[13.5px] leading-relaxed text-taupe">
                    REZ1 operates online — serving customers and salons wherever they are.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-espresso shadow-sm ring-1 ring-espresso/10">
                  <Clock size={17} aria-hidden />
                </span>
                <div>
                  <p className="font-heading text-[14px] font-bold">Response time</p>
                  <p className="mt-0.5 text-[13.5px] leading-relaxed text-taupe">
                    We aim to reply to every message as promptly as we can.
                  </p>
                </div>
              </li>
            </ul>

            <div className="mt-8">
              <a
                href={WHATSAPP_BASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-6 py-3.5 font-heading text-[13px] font-bold uppercase tracking-[0.12em] text-espresso shadow-sm transition-all duration-300 ease-soft hover:bg-[#1EBE5D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] sm:w-auto"
              >
                <WhatsAppIcon size={18} />
                Chat on WhatsApp
              </a>
            </div>
          </ScrollReveal>

          {/* Form */}
          <ScrollReveal delay={120}>
            <form
              onSubmit={onSubmit}
              noValidate
              className="rounded-2xl bg-white p-6 shadow-[0_18px_60px_rgba(36,28,25,0.08)] ring-1 ring-espresso/10 md:p-8"
              aria-label="Contact form"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="font-heading text-[12.5px] font-bold uppercase tracking-[0.12em] text-ink"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={values.name}
                    onChange={(e) => update('name', e.target.value)}
                    placeholder="Your name"
                    className={fieldClass(errors.name)}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-2 flex items-center gap-1.5 text-[12.5px] text-terracotta-deep">
                      <AlertCircle size={13} aria-hidden /> {errors.name}
                    </p>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="font-heading text-[12.5px] font-bold uppercase tracking-[0.12em] text-ink"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={values.email}
                    onChange={(e) => update('email', e.target.value)}
                    placeholder="you@example.com"
                    className={fieldClass(errors.email)}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-2 flex items-center gap-1.5 text-[12.5px] text-terracotta-deep">
                      <AlertCircle size={13} aria-hidden /> {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="font-heading text-[12.5px] font-bold uppercase tracking-[0.12em] text-ink"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => update('subject', e.target.value)}
                  placeholder="What is this about?"
                  className={fieldClass(errors.subject)}
                  aria-invalid={!!errors.subject}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                />
                {errors.subject && (
                  <p id="contact-subject-error" className="mt-2 flex items-center gap-1.5 text-[12.5px] text-terracotta-deep">
                    <AlertCircle size={13} aria-hidden /> {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="font-heading text-[12.5px] font-bold uppercase tracking-[0.12em] text-ink"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  value={values.message}
                  onChange={(e) => update('message', e.target.value)}
                  placeholder="Tell us a little more…"
                  rows={5}
                  className={`${fieldClass(errors.message)} resize-y`}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-2 flex items-center gap-1.5 text-[12.5px] text-terracotta-deep">
                    <AlertCircle size={13} aria-hidden /> {errors.message}
                  </p>
                )}
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-espresso px-7 py-3.5 font-heading text-[13px] font-bold uppercase tracking-[0.14em] text-ivory transition-all duration-300 ease-soft hover:bg-espresso-lighter focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso sm:w-auto"
                >
                  <Mail size={15} aria-hidden />
                  Send via Email
                </button>
                <button
                  type="button"
                  onClick={() => handleSend('whatsapp')}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 font-heading text-[13px] font-bold uppercase tracking-[0.14em] text-espresso transition-all duration-300 ease-soft hover:bg-[#1EBE5D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] sm:w-auto"
                >
                  <WhatsAppIcon size={16} />
                  Send via WhatsApp
                </button>
              </div>

              {submittedChannel && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-xl bg-sage/20 px-4 py-3 text-[13.5px] leading-relaxed text-ink"
                >
                  <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-sage-deep" aria-hidden />
                  <p>
                    {submittedChannel === 'whatsapp' ? (
                      <>
                        Opening WhatsApp to send your message to{' '}
                        <span className="font-semibold">{WHATSAPP_DISPLAY}</span>.{' '}
                        <a
                          href={lastActionUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold underline hover:text-sage-deep"
                        >
                          Open WhatsApp again
                        </a>
                      </>
                    ) : (
                      <>
                        Opening your email app to send your message to{' '}
                        <span className="font-semibold">{CONTACT_EMAIL}</span>.{' '}
                        <a
                          href={lastActionUrl}
                          className="font-semibold underline hover:text-sage-deep"
                        >
                          Click here if it didn&apos;t open
                        </a>
                      </>
                    )}
                  </p>
                </div>
              )}
            </form>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
