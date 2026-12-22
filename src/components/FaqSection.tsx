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
      className="border-b border-mdb-hairline bg-mdb-canvas"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        <Reveal className="lg:col-span-5 flex flex-col gap-3">
          <span className="text-[11px] font-semibold tracking-[0.09em] uppercase text-mdb-green-dark">
            07. Questions
          </span>
          <h2 className="font-headline text-[30px] leading-[1.2] tracking-[-0.02em] lg:text-[42px] lg:leading-[1.16] font-medium text-mdb-ink">
            Straight answers.
          </h2>
          <p className="text-[16px] leading-[1.55] text-mdb-slate max-w-prose">
            The questions we’re asked most, answered the way we’d answer on a
            call.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-7 flex flex-col divide-y divide-mdb-hairline border-t border-b border-mdb-hairline">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <div key={faq.question} className="bg-mdb-canvas">
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 py-5 px-2 text-left font-headline text-[17px] lg:text-[18px] leading-[1.4] font-semibold text-mdb-ink hover:text-mdb-green-dark transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-mdb-green-dark rounded-sm"
                >
                  <span>{faq.question}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-flex shrink-0"
                  >
                    <ChevronDown
                      className={`w-5 h-5 transition-colors duration-150 ${
                        isOpen ? 'text-mdb-green-dark' : 'text-mdb-steel'
                      }`}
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
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-2 pb-5 pt-0.5">
                        <p className="text-[15px] leading-[1.6] text-mdb-slate max-w-prose">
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
