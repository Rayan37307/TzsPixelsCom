import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import type { MouseEvent } from 'react';
import { Reveal } from './MotionPrimitives';
import { useSmoothScroll } from './SmoothScroll';

interface FooterProps {
  onBookReview: () => void;
  onOpenLegal: (doc: 'privacy' | 'terms') => void;
}

export function Footer({ onBookReview, onOpenLegal }: FooterProps) {
  const { scrollTo } = useSmoothScroll();

  const handleAnchor = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      scrollTo(href, { offset: href === '#top' ? 0 : -72 });
    }
  };

  return (
    <footer className="border-t border-light-outline-variant bg-light-inverse-surface text-light-inverse-on-surface">
      <div className="max-w-[1240px] mx-auto px-gutter-md lg:px-page-margin py-section-sm flex flex-col gap-gutter-lg lg:gap-gutter-xl">
        <Reveal className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md lg:gap-gutter-lg pb-gutter-lg lg:pb-gutter-xl border-b border-light-inverse-on-surface/15">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-inverse-on-surface">
            Let’s stop the leaks.
          </h2>
          <motion.a
            href="#contact"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={(e) => {
              e.preventDefault();
              onBookReview();
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-light-lime-container text-light-on-lime-container px-gutter-lg py-3 font-label text-label-lg hover:bg-light-surface-container-lowest transition-colors duration-state-change whitespace-nowrap"
          >
            Book a growth review
          </motion.a>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl">
          <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
            <a
              href="#top"
              onClick={(e) => handleAnchor(e, '#top')}
              className="inline-flex items-center gap-gutter-sm font-headline text-title-lg text-light-inverse-on-surface w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-lime-container rounded-sm"
            >
              <img
                src="/assets/aistudio/cd98184e-cde3-4f69-b45f-fb16a0179829_b4549791.jpg"
                alt="TZS Pixels logo"
                className="w-8 h-8 lg:w-9 lg:h-9 rounded-md object-cover border border-light-inverse-on-surface/15 shrink-0"
              />
              <span>TZS PIXELS</span>
            </a>
            <p className="font-body text-body-sm lg:text-body-md text-light-inverse-on-surface/75 max-w-prose">
              The commerce growth partner for ambitious online brands. One
              senior team for store, ads, content and software — measured on
              profit.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 lg:grid-cols-7 gap-gutter-lg">
            <div className="lg:col-span-2 flex flex-col gap-gutter-xs lg:gap-gutter-sm">
              <span className="font-mono text-label-sm uppercase text-light-lime-container">
                Services
              </span>
              <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-light-inverse-on-surface/80">
                <li>
                  <a
                    href="#services"
                    onClick={(e) => handleAnchor(e, '#services')}
                    className="hover:text-light-lime-container transition-colors"
                  >
                    Ecommerce Growth
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    onClick={(e) => handleAnchor(e, '#services')}
                    className="hover:text-light-lime-container transition-colors"
                  >
                    Digital Marketing
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    onClick={(e) => handleAnchor(e, '#services')}
                    className="hover:text-light-lime-container transition-colors"
                  >
                    Content Production
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    onClick={(e) => handleAnchor(e, '#services')}
                    className="hover:text-light-lime-container transition-colors"
                  >
                    Software Development
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2 flex flex-col gap-gutter-xs lg:gap-gutter-sm">
              <span className="font-mono text-label-sm uppercase text-light-lime-container">
                Company
              </span>
              <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-light-inverse-on-surface/80">
                <li>
                  <a
                    href="#work"
                    onClick={(e) => handleAnchor(e, '#work')}
                    className="hover:text-light-lime-container transition-colors"
                  >
                    Selected work
                  </a>
                </li>
                <li>
                  <a
                    href="#why-tzs"
                    onClick={(e) => handleAnchor(e, '#why-tzs')}
                    className="hover:text-light-lime-container transition-colors"
                  >
                    Why us
                  </a>
                </li>
                <li>
                  <a
                    href="#delivered-orders"
                    onClick={(e) => handleAnchor(e, '#delivered-orders')}
                    className="hover:text-light-lime-container transition-colors"
                  >
                    Delivered Orders
                  </a>
                </li>
                <li>
                  <a
                    href="#insights"
                    onClick={(e) => handleAnchor(e, '#insights')}
                    className="hover:text-light-lime-container transition-colors"
                  >
                    Insights
                  </a>
                </li>
                <li>
                  <a
                    href="#questions"
                    onClick={(e) => handleAnchor(e, '#questions')}
                    className="hover:text-light-lime-container transition-colors"
                  >
                    Questions
                  </a>
                </li>
              </ul>
            </div>

            <div className="hidden lg:flex lg:col-span-3 flex-col gap-gutter-sm">
              <span className="font-mono text-label-sm uppercase text-light-lime-container">
                Get in touch
              </span>
              <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-light-inverse-on-surface/80">
                <li>
                  <a
                    href="mailto:partners@tzspixels.com"
                    className="hover:text-light-lime-container transition-colors"
                  >
                    partners@tzspixels.com
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      onBookReview();
                    }}
                    className="hover:text-light-lime-container transition-colors"
                  >
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      onBookReview();
                    }}
                    className="hover:text-light-lime-container transition-colors"
                  >
                    Book a growth review
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-gutter-md lg:pt-gutter-lg border-t border-light-inverse-on-surface/15 flex flex-row items-center justify-between gap-gutter-sm lg:gap-gutter-md font-body text-body-sm text-light-inverse-on-surface/65">
          <span>
            <span className="sm:hidden">© 2026 TZS Pixels</span>
            <span className="hidden sm:inline">
              © 2026 TZS Pixels. All rights reserved.
            </span>
          </span>
          <div className="flex items-center gap-gutter-md lg:gap-gutter-lg">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hidden sm:inline hover:text-light-inverse-on-surface cursor-pointer"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hidden sm:inline hover:text-light-inverse-on-surface cursor-pointer"
            >
              Terms
            </button>
            <a
              href="#top"
              onClick={(e) => handleAnchor(e, '#top')}
              className="inline-flex items-center gap-gutter-xs text-light-lime-container hover:underline whitespace-nowrap"
            >
              <span>Back to top</span>
              <ArrowUp className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
