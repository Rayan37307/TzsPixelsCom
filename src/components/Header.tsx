import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useState, type MouseEvent } from 'react';
import { NAV_ITEMS } from '../data/content';
import { useSmoothScroll } from './SmoothScroll';

interface HeaderProps {
  onBookReview: () => void;
}

export function Header({ onBookReview }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollTo } = useSmoothScroll();

  const handleAnchorClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      setMenuOpen(false);
      scrollTo(href, { offset: href === '#top' ? 0 : -64 });
    }
  };

  const handleBookClick = () => {
    setMenuOpen(false);
    onBookReview();
  };

  return (
    <header className="sticky top-0 z-40 bg-mdb-canvas/95 backdrop-blur-md border-b border-mdb-hairline">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        <a
          href="#top"
          onClick={(e) => handleAnchorClick(e, '#top')}
          className="group inline-flex items-center gap-2.5 min-h-[44px] font-headline text-[16px] lg:text-[18px] font-semibold text-mdb-ink tracking-[-0.02em] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mdb-green-dark rounded-md"
        >
          <img
            src="/assets/aistudio/cd98184e-cde3-4f69-b45f-fb16a0179829_b4549791.jpg"
            alt="TZS Pixels logo"
            width={1600}
            height={1600}
            className="w-8 h-8 rounded-md object-cover border border-mdb-hairline shrink-0 transition-transform duration-200 group-hover:scale-105"
          />
          <span>TZS Pixels</span>
        </a>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleAnchorClick(e, item.href)}
              className="py-2 text-[14px] font-medium text-mdb-slate hover:text-mdb-green-dark border-b-2 border-transparent hover:border-mdb-green-dark transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mdb-green-dark rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <motion.a
            href="#contact"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => {
              e.preventDefault();
              handleBookClick();
            }}
            className="inline-flex items-center justify-center min-h-[40px] sm:min-h-[42px] rounded-full bg-mdb-green text-mdb-on-primary px-4 sm:px-[22px] py-2 text-[13px] sm:text-[14px] font-semibold leading-[1.3] hover:bg-mdb-primary-deep active:bg-mdb-primary-pressed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-mdb-green-dark transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span className="sm:hidden">Book review</span>
            <span className="hidden sm:inline">Book a growth review</span>
          </motion.a>

          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Toggle navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md bg-mdb-canvas border border-mdb-hairline-strong text-mdb-ink hover:bg-mdb-surface-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mdb-green-dark transition-colors duration-150 shrink-0"
          >
            {menuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-mdb-hairline bg-mdb-surface"
          >
            <nav aria-label="Mobile" className="px-4 sm:px-6 py-4 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleAnchorClick(e, item.href)}
                  className="min-h-[44px] flex items-center py-2 text-[15px] font-medium text-mdb-ink hover:text-mdb-green-dark transition-colors duration-150"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleBookClick();
                }}
                className="mt-2 inline-flex items-center justify-center min-h-[44px] rounded-full bg-mdb-green text-mdb-on-primary px-6 py-2.5 text-[14px] font-semibold hover:bg-mdb-primary-deep active:bg-mdb-primary-pressed transition-colors duration-150"
              >
                Book a growth review
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
