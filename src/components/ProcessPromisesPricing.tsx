import { motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  KeyRound,
  MessagesSquare,
  Wallet,
} from 'lucide-react';
import {
  INSIGHTS,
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
  const className = 'w-5 h-5 lg:w-[22px] lg:h-[22px] text-light-lime shrink-0';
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
        className="border-t border-light-outline-variant bg-light-surface-container-low"
      >
        <div className="max-w-[1240px] mx-auto px-gutter-md lg:px-page-margin py-section-sm lg:py-section flex flex-col gap-gutter-lg lg:gap-gutter-xl">
          <Reveal className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-label-sm text-light-lime">
              04 / How we work
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
              A straight path from leak to fixed.
            </h2>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md lg:gap-gutter-lg items-stretch">
            {PROCESS_STEPS.map((step) => (
              <StaggerItem key={step.index} className="h-full">
                <motion.article
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary/60 transition-colors duration-state-change p-gutter-md lg:p-gutter-lg flex flex-col justify-between gap-gutter-sm lg:gap-gutter-md"
                >
                  <div className="flex flex-col gap-gutter-sm">
                    <span className="font-mono text-label-sm text-light-lime">
                      {step.index}
                    </span>
                    <h3 className="font-headline text-title-lg text-light-on-surface">
                      {step.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {step.description}
                    </p>
                  </div>
                  <span className="font-mono text-label-sm text-light-on-surface border-t border-light-outline-variant pt-gutter-sm">
                    {step.meta}
                  </span>
                </motion.article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 05 Why TZS */}
      <section id="why-tzs" className="border-t border-light-outline-variant">
        <div className="max-w-[1240px] mx-auto px-gutter-md lg:px-page-margin py-section-sm lg:py-section flex flex-col gap-gutter-lg lg:gap-gutter-xl">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-sm lg:gap-gutter-lg items-end">
            <div className="lg:col-span-6 flex flex-col gap-gutter-sm">
              <span className="font-mono text-label-sm text-light-lime">
                05 / Why TZS
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                Our promises.
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="font-body text-body-md text-light-on-surface-variant">
                Premium buyers buy people, not slide decks. Here is what working
                with us actually means.
              </p>
            </div>
          </Reveal>

          <StaggerGrid
            stagger={0.06}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md lg:gap-gutter-lg"
          >
            {PROMISES.map((promise) => (
              <StaggerItem key={promise.title} className="h-full">
                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-md bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary/60 transition-colors duration-state-change p-gutter-md lg:p-gutter-lg flex flex-col gap-gutter-xs lg:gap-gutter-sm"
                >
                  <PromiseIcon icon={promise.icon} />
                  <h3 className="font-headline text-title-lg text-light-on-surface">
                    {promise.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {promise.description}
                  </p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 06 Pricing */}
      <section
        id="pricing"
        className="border-t border-light-outline-variant bg-light-surface-container-low"
      >
        <div className="max-w-[1240px] mx-auto px-gutter-md lg:px-page-margin py-section-sm lg:py-section flex flex-col gap-gutter-lg lg:gap-gutter-xl">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-sm lg:gap-gutter-lg items-end">
            <div className="lg:col-span-6 flex flex-col gap-gutter-sm">
              <span className="font-mono text-label-sm text-light-lime">
                06 / Pricing
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                Clear ways to start.
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="font-body text-body-md text-light-on-surface-variant">
                Premium doesn’t mean secret. Here is what you can expect — a
                written quote always comes before any paid work.
              </p>
            </div>
          </Reveal>

          <StaggerGrid
            stagger={0.06}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md lg:gap-gutter-lg items-stretch"
          >
            {PRICING_TIERS.map((tier) => (
              <StaggerItem key={tier.title} className="h-full">
                <motion.article
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className={`h-full flex flex-col justify-between gap-gutter-md lg:gap-gutter-lg rounded-md bg-light-surface-container-lowest p-gutter-md lg:p-gutter-lg transition-colors duration-state-change ${
                    tier.highlighted
                      ? 'border-2 border-light-primary'
                      : 'border border-light-outline-variant hover:border-light-primary/60'
                  }`}
                >
                  <div className="flex flex-col gap-gutter-xs lg:gap-gutter-sm">
                    {tier.highlighted ? (
                      <span className="self-start inline-flex items-center rounded-full bg-light-lime-container text-light-on-lime-container px-2.5 py-0.5 font-mono text-label-sm tabular-nums">
                        {tier.label}
                      </span>
                    ) : (
                      <span className="font-mono text-label-sm text-light-on-surface-variant">
                        {tier.title === 'Growth Review' ? (
                          <span className="text-light-lime">{tier.label}</span>
                        ) : (
                          tier.label
                        )}
                      </span>
                    )}
                    <h3 className="font-headline text-title-lg text-light-on-surface">
                      {tier.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      {tier.description}
                    </p>
                  </div>
                  <footer className="pt-gutter-sm lg:pt-gutter-md border-t border-light-outline-variant">
                    <a
                      href="#contact"
                      onClick={(e) => {
                        e.preventDefault();
                        onBookReview(tier.formOption);
                      }}
                      className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface hover:text-light-lime transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
                    >
                      <span>{tier.ctaLabel}</span>
                      <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
                    </a>
                  </footer>
                </motion.article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 07 Insights */}
      <section id="insights" className="border-t border-light-outline-variant">
        <div className="max-w-[1240px] mx-auto px-gutter-md lg:px-page-margin py-section-sm lg:py-section flex flex-col gap-gutter-lg lg:gap-gutter-xl">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-sm lg:gap-gutter-lg items-end">
            <div className="lg:col-span-6 flex flex-col gap-gutter-sm">
              <span className="font-mono text-label-sm text-light-lime">
                07 / Insights
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                What we see.
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="font-body text-body-md text-light-on-surface-variant">
                A point of view, not a content farm. Full teardowns coming soon
                — these are the leaks we fix every week.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md lg:gap-gutter-lg items-stretch">
            {INSIGHTS.map((insight) => (
              <StaggerItem key={insight.title} className="h-full">
                <motion.article
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-md bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary/60 transition-colors duration-state-change p-gutter-md lg:p-gutter-lg flex flex-col gap-gutter-sm lg:gap-gutter-md"
                >
                  <span className="self-start inline-flex items-center rounded-full bg-light-surface-container-lowest border border-light-outline-variant px-2.5 py-0.5 font-mono text-label-sm text-light-on-surface-variant">
                    {insight.status}
                  </span>
                  <h3 className="font-headline text-title-lg text-light-on-surface text-balance">
                    {insight.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {insight.description}
                  </p>
                </motion.article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>
    </>
  );
}
