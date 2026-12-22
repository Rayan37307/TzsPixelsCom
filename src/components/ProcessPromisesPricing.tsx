import { motion } from 'framer-motion';
import {
  BadgeCheck,
  KeyRound,
  MessagesSquare,
  Wallet,
} from 'lucide-react';
import {
  PRICING_TIERS,
  PROCESS_STEPS,
  PROMISES,
  type PromiseItem,
} from '../data/content';
import { Reveal, StaggerGrid, StaggerItem } from './MotionPrimitives';

interface ProcessPromisesPricingProps {
  onBookReview: (serviceOption?: string) => void;
}

function PromiseIcon({ icon }: { icon: PromiseItem['icon'] }) {
  const className = 'w-5 h-5 text-mdb-green-dark shrink-0';
  switch (icon) {
    case 'badge-check':
      return <BadgeCheck className={className} aria-hidden="true" />;
    case 'wallet':
      return <Wallet className={className} aria-hidden="true" />;
    case 'key':
      return <KeyRound className={className} aria-hidden="true" />;
    case 'messages':
      return <MessagesSquare className={className} aria-hidden="true" />;
  }
}

export function ProcessPromisesPricing({
  onBookReview,
}: ProcessPromisesPricingProps) {
  return (
    <>
      {/* 04 How we work */}
      <section
        id="how-we-work"
        className="border-t border-b border-mdb-hairline bg-mdb-surface"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-24 flex flex-col gap-10 lg:gap-12">
          <Reveal className="flex flex-col gap-3">
            <span className="text-[11px] font-semibold tracking-[0.09em] uppercase text-mdb-green-dark">
              04. How we work
            </span>
            <h2 className="font-headline text-[30px] leading-[1.2] tracking-[-0.02em] lg:text-[42px] lg:leading-[1.16] font-medium text-mdb-ink text-balance">
              A straight path from leak to fixed.
            </h2>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 items-stretch">
            {PROCESS_STEPS.map((step) => (
              <StaggerItem key={step.index} className="h-full">
                <article className="h-full border-t-2 border-mdb-green-dark pt-6 flex flex-col justify-between gap-5">
                  <div className="flex flex-col gap-2.5">
                    <span className="font-mono text-[13px] font-semibold text-mdb-green-dark tabular-nums">
                      {step.index}
                    </span>
                    <h3 className="font-headline text-[22px] leading-[1.3] font-medium text-mdb-ink">
                      {step.title}
                    </h3>
                    <p className="text-[15px] leading-[1.55] text-mdb-slate">
                      {step.description}
                    </p>
                  </div>
                  <span className="font-mono text-[12px] text-mdb-steel">
                    {step.meta}
                  </span>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 05 Why TZS */}
      <section id="why-tzs" className="border-b border-mdb-hairline bg-mdb-canvas">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-24 flex flex-col gap-10 lg:gap-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-end">
            <div className="lg:col-span-6 flex flex-col gap-3">
              <span className="text-[11px] font-semibold tracking-[0.09em] uppercase text-mdb-green-dark">
                05. Why TZS
              </span>
              <h2 className="font-headline text-[30px] leading-[1.2] tracking-[-0.02em] lg:text-[42px] lg:leading-[1.16] font-medium text-mdb-ink">
                Our promises.
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-[16px] leading-[1.55] text-mdb-slate">
                Premium buyers buy people, not slide decks. Here is what working
                with us actually means.
              </p>
            </div>
          </Reveal>

          <StaggerGrid
            stagger={0.06}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {PROMISES.map((promise) => (
              <StaggerItem key={promise.title} className="h-full">
                <div className="h-full rounded-[12px] bg-mdb-surface border border-mdb-hairline p-6 flex flex-col gap-3">
                  <span className="w-10 h-10 rounded-[8px] bg-mdb-surface-feature border border-mdb-green-soft flex items-center justify-center">
                    <PromiseIcon icon={promise.icon} />
                  </span>
                  <h3 className="font-headline text-[18px] leading-[1.35] font-semibold text-mdb-ink">
                    {promise.title}
                  </h3>
                  <p className="text-[14px] leading-[1.55] text-mdb-slate text-pretty">
                    {promise.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 06 Pricing */}
      <section
        id="pricing"
        className="border-b border-mdb-hairline bg-mdb-surface"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 flex flex-col gap-10 lg:gap-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-end">
            <div className="lg:col-span-6 flex flex-col gap-3">
              <span className="text-[11px] font-semibold tracking-[0.09em] uppercase text-mdb-green-dark">
                06. Pricing
              </span>
              <h2 className="font-headline text-[30px] leading-[1.2] tracking-[-0.02em] lg:text-[42px] lg:leading-[1.16] font-medium text-mdb-ink">
                Clear ways to start.
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-[16px] leading-[1.55] text-mdb-slate">
                Premium doesn’t mean secret. Here is what you can expect: a
                written quote always comes before any paid work.
              </p>
            </div>
          </Reveal>

          <StaggerGrid
            stagger={0.06}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch"
          >
            {PRICING_TIERS.map((tier) => (
              <StaggerItem key={tier.title} className="h-full">
                <motion.article
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className={`h-full flex flex-col justify-between gap-6 rounded-[12px] p-6 lg:p-7 transition-shadow duration-150 ${
                    tier.highlighted
                      ? 'bg-mdb-surface-feature border-2 border-mdb-green shadow-[var(--shadow-mdb-card)]'
                      : 'bg-mdb-canvas border border-mdb-hairline hover:shadow-[var(--shadow-mdb-subtle)]'
                  }`}
                >
                  <div className="flex flex-col gap-3">
                    {tier.highlighted ? (
                      <span className="self-start inline-flex items-center rounded-full bg-mdb-teal-deep text-mdb-green px-3 py-1 text-[12px] font-semibold tabular-nums">
                        {tier.label}
                      </span>
                    ) : (
                      <span
                        className={`text-[12px] font-semibold tracking-[0.02em] ${
                          tier.title === 'Growth Review'
                            ? 'text-mdb-green-dark'
                            : 'text-mdb-steel'
                        }`}
                      >
                        {tier.label}
                      </span>
                    )}
                    <h3 className="font-headline text-[22px] leading-[1.3] font-medium text-mdb-ink">
                      {tier.title}
                    </h3>
                    <p className="text-[14px] leading-[1.55] text-mdb-slate text-pretty">
                      {tier.description}
                    </p>
                  </div>
                  <footer className="pt-4 border-t border-mdb-hairline">
                    <a
                      href="#contact"
                      onClick={(e) => {
                        e.preventDefault();
                        onBookReview(tier.formOption);
                      }}
                      className={`w-full inline-flex items-center justify-center min-h-[42px] rounded-full px-5 py-2.5 text-[14px] font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mdb-green-dark ${
                        tier.highlighted
                          ? 'bg-mdb-green text-mdb-on-primary hover:bg-mdb-primary-deep active:bg-mdb-primary-pressed'
                          : 'bg-transparent text-mdb-ink border border-mdb-hairline-strong hover:border-mdb-ink hover:bg-mdb-surface-soft'
                      }`}
                    >
                      {tier.ctaLabel}
                    </a>
                  </footer>
                </motion.article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>
    </>
  );
}
