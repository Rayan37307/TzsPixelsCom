import { motion } from 'framer-motion';
import { CheckCircle2, Mail } from 'lucide-react';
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
    <section
      id="contact"
      className="bg-mdb-surface"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        {/* Left info */}
        <Reveal className="lg:col-span-5 flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <span className="text-[11px] font-semibold tracking-[0.09em] uppercase text-mdb-green-dark">
              Talk to us
            </span>
            <h2 className="font-headline text-[30px] leading-[1.2] tracking-[-0.02em] lg:text-[42px] lg:leading-[1.16] font-medium text-mdb-ink">
              Ready when you are.
            </h2>
            <p className="text-[16px] leading-[1.55] text-mdb-slate">
              Tell us about your brand and we’ll take a look. A senior partner
              replies within four business hours.
            </p>
          </div>

          <dl className="flex flex-col gap-5 pt-6 border-t border-mdb-hairline">
            <div className="flex flex-col gap-1">
              <dt className="text-[12px] font-semibold tracking-[0.04em] uppercase text-mdb-steel">
                Email
              </dt>
              <dd>
                <a
                  href="mailto:partners@tzspixels.com"
                  className="text-[16px] font-medium text-mdb-ink hover:text-mdb-green-dark transition-colors duration-150"
                >
                  partners@tzspixels.com
                </a>
              </dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-[12px] font-semibold tracking-[0.04em] uppercase text-mdb-steel">
                WhatsApp
              </dt>
              <dd>
                <a
                  href="mailto:partners@tzspixels.com?subject=WhatsApp%20growth%20review%20request"
                  className="inline-flex items-center min-h-[44px] text-[16px] font-medium text-mdb-green-dark hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mdb-green-dark rounded-sm"
                >
                  Ask for our WhatsApp number
                </a>
              </dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-[12px] font-semibold tracking-[0.04em] uppercase text-mdb-steel">
                Reply time
              </dt>
              <dd className="text-[15px] text-mdb-ink">
                Within four business hours.
              </dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-[12px] font-semibold tracking-[0.04em] uppercase text-mdb-steel">
                Base
              </dt>
              <dd className="text-[15px] text-mdb-ink">
                Dhaka, Bangladesh (serving brands online).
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
            className="rounded-[12px] bg-mdb-canvas border border-mdb-hairline p-6 sm:p-8 lg:p-10 shadow-[var(--shadow-mdb-subtle)] flex flex-col gap-6"
          >
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2 sm:gap-3 border-b border-mdb-hairline pb-5">
              <h3 className="font-headline text-[22px] font-medium text-mdb-ink">
                Tell us about your brand
              </h3>
              <span className="self-start sm:self-auto inline-flex items-center rounded-full bg-mdb-green-soft text-mdb-green-dark px-3 py-1 text-[12px] font-semibold whitespace-nowrap shrink-0">
                Reply within 4 business hours
              </span>
            </div>

            {submittedName && (
              <div
                role="status"
                className="rounded-[8px] bg-mdb-surface-feature border border-mdb-green/60 p-4 flex items-start justify-between gap-4"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-5 h-5 text-mdb-green-dark mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <p className="text-[14px] leading-[1.55] text-mdb-ink">
                    Thanks, {submittedName}. Request received: a senior partner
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
                  className="inline-flex items-center min-h-[44px] px-2 text-[13px] font-semibold text-mdb-green-dark hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mdb-green-dark rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            )}

            {error && (
              <p
                role="alert"
                className="rounded-[8px] bg-mdb-error-bg border border-mdb-error-border px-4 py-3 text-[14px] text-mdb-error-text"
              >
                {error}
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-[14px] font-medium text-mdb-ink">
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
                  className="w-full h-11 rounded-[8px] bg-mdb-canvas border border-mdb-hairline-strong px-3.5 text-[15px] text-mdb-ink placeholder:text-mdb-stone focus:border-mdb-green-dark focus:ring-2 focus:ring-mdb-green-dark/25 focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-[14px] font-medium text-mdb-ink">
                  Work email *
                </span>
                <div className="relative flex items-center">
                  <Mail
                    className="w-[18px] h-[18px] text-mdb-steel absolute left-3 pointer-events-none"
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
                    className="w-full h-11 rounded-[8px] bg-mdb-canvas border border-mdb-hairline-strong pl-10 pr-3.5 text-[15px] text-mdb-ink placeholder:text-mdb-stone focus:border-mdb-green-dark focus:ring-2 focus:ring-mdb-green-dark/25 focus:outline-none"
                  />
                </div>
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="text-[14px] font-medium text-mdb-ink">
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
                className="w-full h-11 rounded-[8px] bg-mdb-canvas border border-mdb-hairline-strong px-3.5 text-[15px] text-mdb-ink placeholder:text-mdb-stone focus:border-mdb-green-dark focus:ring-2 focus:ring-mdb-green-dark/25 focus:outline-none"
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-[14px] font-medium text-mdb-ink">
                  Monthly orders or revenue range
                </span>
                <select
                  name="range"
                  value={form.range}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, range: e.target.value }))
                  }
                  className="w-full h-11 rounded-[8px] bg-mdb-canvas border border-mdb-hairline-strong px-3.5 text-[15px] text-mdb-ink focus:border-mdb-green-dark focus:ring-2 focus:ring-mdb-green-dark/25 focus:outline-none"
                >
                  <option value="">Select a range</option>
                  {ORDER_RANGES.map((range) => (
                    <option key={range} value={range}>
                      {range}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-[14px] font-medium text-mdb-ink">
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
                  className="w-full h-11 rounded-[8px] bg-mdb-canvas border border-mdb-hairline-strong px-3.5 text-[15px] text-mdb-ink focus:border-mdb-green-dark focus:ring-2 focus:ring-mdb-green-dark/25 focus:outline-none"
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

            <label className="flex flex-col gap-1.5">
              <span className="text-[14px] font-medium text-mdb-ink">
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
                className="w-full rounded-[8px] bg-mdb-canvas border border-mdb-hairline-strong px-3.5 py-3 text-[15px] text-mdb-ink placeholder:text-mdb-stone focus:border-mdb-green-dark focus:ring-2 focus:ring-mdb-green-dark/25 focus:outline-none"
              />
            </label>

            <div className="flex flex-col gap-3">
              <motion.button
                type="submit"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto self-start inline-flex items-center justify-center min-h-[46px] rounded-full bg-mdb-green text-mdb-on-primary px-8 py-3 text-[14px] font-semibold hover:bg-mdb-primary-deep active:bg-mdb-primary-pressed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-mdb-green-dark transition-colors duration-150"
              >
                Request my growth review
              </motion.button>
              <p className="text-[13px] text-mdb-steel">
                No commitment. We use your details only to reply. See our{' '}
                <button
                  type="button"
                  onClick={onOpenPrivacy}
                  className="text-mdb-green-dark font-medium underline hover:text-mdb-ink"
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
