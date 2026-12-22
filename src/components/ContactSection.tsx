import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Mail } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { ORDER_RANGES, SERVICE_OPTIONS } from '../data/content';
import { Reveal } from './MotionPrimitives';

interface ContactSectionProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
  onOpenPrivacy: () => void;
}

interface FormState {
  name: string;
  email: string;
  website: string;
  range: string;
  service: string;
  notes: string;
}

const STORAGE_KEY = 'tzs_pixels_last_inquiry';

export function ContactSection({
  selectedService,
  onServiceChange,
  onOpenPrivacy,
}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    website: '',
    range: '',
    service: selectedService,
    notes: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [submittedName, setSubmittedName] = useState<string | null>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved).name as string | null) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (selectedService) {
      setForm((prev) => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedWebsite = form.website.trim();

    if (!trimmedName) {
      setError('Please enter your name.');
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid work email address.');
      return;
    }
    if (!trimmedWebsite) {
      setError('Please enter your website or Facebook Page URL.');
      return;
    }

    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          website: trimmedWebsite,
          range: form.range,
          service: form.service,
          submittedAt: new Date().toISOString(),
        })
      );
    } catch {
      // ignore storage errors
    }

    setSubmittedName(trimmedName);
    setForm({
      name: '',
      email: '',
      website: '',
      range: '',
      service: '',
      notes: '',
    });
    onServiceChange('');
  };

  return (
    <section id="contact" className="border-t border-light-outline-variant">
      <div className="max-w-[1240px] mx-auto px-gutter-md lg:px-page-margin py-section-sm lg:py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl">
        {/* Left info */}
        <Reveal className="lg:col-span-5 flex flex-col gap-gutter-md lg:gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-label-sm text-light-lime">
              Talk to us
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              Ready when you are.
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Tell us about your brand and we’ll take a look. A senior partner
              replies within four business hours.
            </p>
          </div>

          <dl className="flex flex-col gap-gutter-md pt-gutter-sm lg:pt-gutter-md border-t border-light-outline-variant">
            <div className="flex flex-col gap-gutter-xs">
              <dt className="font-mono text-label-sm text-light-on-surface-variant">
                Email
              </dt>
              <dd>
                <a
                  href="mailto:partners@tzspixels.com"
                  className="font-body text-title-md text-light-on-surface hover:text-light-lime transition-colors duration-state-change"
                >
                  partners@tzspixels.com
                </a>
              </dd>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <dt className="font-mono text-label-sm text-light-on-surface-variant">
                WhatsApp
              </dt>
              <dd>
                <a
                  href="mailto:partners@tzspixels.com?subject=WhatsApp%20growth%20review%20request"
                  onClick={(e) => {
                    e.preventDefault();
                    const el = document.getElementById('growth-review-name');
                    el?.focus();
                  }}
                  className="inline-flex items-center gap-gutter-xs font-body text-title-md text-light-lime hover:underline"
                >
                  <span>Chat with us on WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </dd>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <dt className="font-mono text-label-sm text-light-on-surface-variant">
                Reply time
              </dt>
              <dd className="font-body text-body-md text-light-on-surface">
                Within four business hours.
              </dd>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <dt className="font-mono text-label-sm text-light-on-surface-variant">
                Base
              </dt>
              <dd className="font-body text-body-md text-light-on-surface">
                Dhaka, Bangladesh — serving brands online.
              </dd>
            </div>
          </dl>
        </Reveal>

        {/* Right form */}
        <Reveal delay={0.08} className="lg:col-span-7">
          <form
            id="growth-review-form"
            onSubmit={handleSubmit}
            noValidate
            className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md lg:p-gutter-xl flex flex-col gap-gutter-md lg:gap-gutter-lg"
          >
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-gutter-xs sm:gap-gutter-sm border-b border-light-outline-variant pb-gutter-sm lg:pb-gutter-md">
              <h3 className="font-headline text-title-lg text-light-on-surface">
                Tell us about your brand
              </h3>
              <span className="self-start sm:self-auto inline-flex items-center rounded-full bg-light-lime-container text-light-on-lime-container px-2.5 lg:px-3 py-0.5 font-mono text-label-sm whitespace-nowrap shrink-0">
                Reply within 4 business hours
              </span>
            </div>

            {submittedName && (
              <div
                role="status"
                className="rounded bg-light-lime-container/30 border border-light-lime/30 p-gutter-md flex items-start justify-between gap-gutter-md"
              >
                <div className="flex items-start gap-gutter-sm">
                  <CheckCircle2
                    className="w-5 h-5 text-light-lime mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <p className="font-body text-body-md text-light-on-surface">
                    Thanks, {submittedName}. Request received — a senior partner
                    will reply within 4 business hours.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedName(null);
                    try {
                      window.localStorage.removeItem(STORAGE_KEY);
                    } catch {
                      // ignore
                    }
                  }}
                  className="font-mono text-label-sm text-light-lime hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            )}

            {error && (
              <p
                role="alert"
                className="rounded bg-light-error-container border border-light-error/30 px-gutter-md py-gutter-sm font-body text-body-sm text-light-on-error-container"
              >
                {error}
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-light-on-surface">
                  Your name *
                </span>
                <input
                  id="growth-review-name"
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="Tariqul Islam"
                  className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-light-on-surface">
                  Work email *
                </span>
                <div className="relative flex items-center">
                  <Mail
                    className="w-[18px] h-[18px] text-light-on-surface-variant absolute left-3 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="email"
                    name="email"
                    required
                    inputMode="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="you@brand.com"
                    className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant pl-10 pr-gutter-md py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                </div>
              </label>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-light-on-surface">
                Website or Facebook Page *
              </span>
              <input
                type="text"
                name="website"
                required
                value={form.website}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, website: e.target.value }))
                }
                placeholder="https://yourstore.com or fb.com/yourbrand"
                className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-light-on-surface">
                  Monthly orders or revenue range
                </span>
                <select
                  name="range"
                  value={form.range}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, range: e.target.value }))
                  }
                  className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-3 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                >
                  <option value="">Select a range</option>
                  {ORDER_RANGES.map((range) => (
                    <option key={range} value={range}>
                      {range}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-light-on-surface">
                  What do you need help with?
                </span>
                <select
                  name="service"
                  value={form.service}
                  onChange={(e) => {
                    const value = e.target.value;
                    setForm((prev) => ({ ...prev, service: value }));
                    onServiceChange(value);
                  }}
                  className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-3 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                >
                  <option value="">Choose what matters most</option>
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-light-on-surface">
                Anything else we should know?
              </span>
              <textarea
                name="notes"
                rows={3}
                value={form.notes}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, notes: e.target.value }))
                }
                placeholder="Share your current return rate, ad spend, or biggest bottleneck..."
                className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
              />
            </label>

            <div className="flex flex-col gap-gutter-sm">
              <motion.button
                type="submit"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto self-start inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-lime-container text-light-on-lime-container px-gutter-xl py-3.5 font-label text-label-lg border border-light-on-lime-container/20 hover:bg-light-primary hover:text-light-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change cursor-pointer"
              >
                Request my growth review
              </motion.button>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                No commitment. We use your details only to reply — see our{' '}
                <button
                  type="button"
                  onClick={onOpenPrivacy}
                  className="text-light-on-surface underline hover:text-light-lime cursor-pointer"
                >
                  privacy policy
                </button>
                .
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
