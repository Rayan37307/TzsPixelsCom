import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { FAQS } from '../data/content';
import { Reveal } from './MotionPrimitives';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="questions"
      className="border-t border-light-outline-variant bg-light-surface-container-low"
    >
      <div className="max-w-[1240px] mx-auto px-gutter-md lg:px-page-margin py-section-sm lg:py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl">
        <Reveal className="lg:col-span-5 flex flex-col gap-gutter-sm">
          <span className="font-mono text-label-sm text-light-lime">
            08 / Questions
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
            Straight answers.
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
            The questions we’re asked most — answered the way we’d answer on a
            call.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-7 flex flex-col gap-gutter-sm lg:gap-gutter-md">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <div
                key={faq.question}
                className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden"
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-gutter-sm lg:gap-gutter-md p-gutter-md lg:p-gutter-lg text-left font-body text-title-md text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-light-primary"
                >
                  <span>{faq.question}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-flex shrink-0"
                  >
                    <ChevronDown
                      className="w-5 h-5 text-light-on-surface-variant"
                      aria-hidden="true"
                    />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden border-t border-light-outline-variant"
                    >
                      <div className="px-gutter-md lg:px-gutter-lg pb-gutter-md lg:pb-gutter-lg pt-gutter-sm">
                        <p className="font-body text-body-md text-light-on-surface-variant">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
