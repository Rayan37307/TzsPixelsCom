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
      scrollTo(href, { offset: href === '#top' ? 0 : -64 });
    }
  };

  return (
    <footer className="bg-mdb-teal-deep text-mdb-on-dark">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16 flex flex-col gap-10 lg:gap-12">
        <Reveal className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-10 border-b border-mdb-hairline-dark">
          <h2 className="font-headline text-[30px] leading-[1.2] tracking-[-0.02em] lg:text-[40px] lg:leading-[1.15] font-medium text-mdb-on-dark">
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
            className="w-full sm:w-auto inline-flex items-center justify-center min-h-[46px] rounded-full bg-mdb-green text-mdb-on-primary px-7 py-3 text-[14px] font-semibold hover:bg-mdb-primary-deep active:bg-mdb-primary-pressed transition-colors duration-150 whitespace-nowrap"
          >
            Book a growth review
          </motion.a>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 flex flex-col gap-3">
            <a
              href="#top"
              onClick={(e) => handleAnchor(e, '#top')}
              className="inline-flex items-center gap-2.5 font-headline text-[18px] font-semibold text-mdb-on-dark w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mdb-green rounded-md"
            >
              <img
                src="/assets/aistudio/cd98184e-cde3-4f69-b45f-fb16a0179829_b4549791.jpg"
                alt="TZS Pixels logo"
                width={1600}
                height={1600}
                className="w-8 h-8 rounded-md object-cover border border-mdb-hairline-dark shrink-0"
              />
              <span>TZS Pixels</span>
            </a>
            <p className="text-[14px] leading-[1.6] text-mdb-on-dark-muted max-w-sm">
              The commerce growth partner for ambitious online brands. One
              senior team for store, ads, content and software, measured on
              profit.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 lg:grid-cols-7 gap-8">
            <div className="lg:col-span-2 flex flex-col gap-3">
              <span className="text-[13px] font-semibold text-mdb-on-dark">
                Services
              </span>
              <ul className="flex flex-col gap-2 text-[14px] text-mdb-on-dark-muted">
                <li>
                  <a
                    href="#services"
                    onClick={(e) => handleAnchor(e, '#services')}
                    className="hover:text-mdb-green transition-colors"
                  >
                    Ecommerce Growth
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    onClick={(e) => handleAnchor(e, '#services')}
                    className="hover:text-mdb-green transition-colors"
                  >
                    Digital Marketing
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    onClick={(e) => handleAnchor(e, '#services')}
                    className="hover:text-mdb-green transition-colors"
                  >
                    Content Production
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    onClick={(e) => handleAnchor(e, '#services')}
                    className="hover:text-mdb-green transition-colors"
                  >
                    Software Development
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2 flex flex-col gap-3">
              <span className="text-[13px] font-semibold text-mdb-on-dark">
                Company
              </span>
              <ul className="flex flex-col gap-2 text-[14px] text-mdb-on-dark-muted">
                <li>
                  <a
                    href="#work"
                    onClick={(e) => handleAnchor(e, '#work')}
                    className="hover:text-mdb-green transition-colors"
                  >
                    Selected work
                  </a>
                </li>
                <li>
                  <a
                    href="#why-tzs"
                    onClick={(e) => handleAnchor(e, '#why-tzs')}
                    className="hover:text-mdb-green transition-colors"
                  >
                    Why us
                  </a>
                </li>
                <li>
                  <a
                    href="#delivered-orders"
                    onClick={(e) => handleAnchor(e, '#delivered-orders')}
                    className="hover:text-mdb-green transition-colors"
                  >
                    Delivered Orders
                  </a>
                </li>
                <li>
                  <a
                    href="#questions"
                    onClick={(e) => handleAnchor(e, '#questions')}
                    className="hover:text-mdb-green transition-colors"
                  >
                    Questions
                  </a>
                </li>
              </ul>
            </div>

            <div className="hidden lg:flex lg:col-span-3 flex-col gap-3">
              <span className="text-[13px] font-semibold text-mdb-on-dark">
                Get in touch
              </span>
              <ul className="flex flex-col gap-2 text-[14px] text-mdb-on-dark-muted">
                <li>
                  <a
                    href="mailto:partners@tzspixels.com"
                    className="hover:text-mdb-green transition-colors"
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
                    className="hover:text-mdb-green transition-colors"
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
                    className="hover:text-mdb-green transition-colors"
                  >
                    Book a growth review
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-mdb-hairline-dark flex flex-row items-center justify-between gap-4 text-[14px] text-mdb-on-dark-muted">
          <span>
            <span className="sm:hidden">© 2026 TZS Pixels</span>
            <span className="hidden sm:inline">
              © 2026 TZS Pixels. All rights reserved.
            </span>
          </span>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hidden sm:inline hover:text-mdb-on-dark cursor-pointer"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hidden sm:inline hover:text-mdb-on-dark cursor-pointer"
            >
              Terms
            </button>
            <a
              href="#top"
              onClick={(e) => handleAnchor(e, '#top')}
              className="inline-flex items-center gap-1.5 text-mdb-green font-medium hover:underline whitespace-nowrap"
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
