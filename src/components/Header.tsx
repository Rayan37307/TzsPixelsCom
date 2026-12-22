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
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const { scrollTo } = useSmoothScroll();

  const handleAnchorClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      setMenuOpen(false);
      scrollTo(href, { offset: href === '#top' ? 0 : -72 });
    }
  };

  const handleBookClick = () => {
    setMenuOpen(false);
    onBookReview();
  };

  return (
    <header className="sticky top-0 z-40 bg-light-surface/90 backdrop-blur-md border-b border-light-outline-variant/80">
      <div className="max-w-[1240px] mx-auto px-gutter-md lg:px-page-margin h-16 lg:h-20 flex items-center justify-between gap-gutter-sm lg:gap-gutter-lg">
        <a
          href="#top"
          onClick={(e) => handleAnchorClick(e, '#top')}
          className="group inline-flex items-center gap-gutter-sm min-h-[44px] font-headline text-title-md lg:text-title-lg text-light-on-surface tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
        >
          <img
            src="/assets/aistudio/cd98184e-cde3-4f69-b45f-fb16a0179829_b4549791.jpg"
            alt="TZS Pixels logo"
            width={1600}
            height={1600}
            className="w-8 h-8 lg:w-9 lg:h-9 rounded-md object-cover border border-light-outline-variant/60 shrink-0 transition-transform duration-200 group-hover:scale-105"
          />
          <span>TZS PIXELS</span>
        </a>

        <nav
          aria-label="Primary"
          onMouseLeave={() => setHoveredNav(null)}
          className="hidden lg:flex items-center gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isHovered = hoveredNav === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onMouseEnter={() => setHoveredNav(item.href)}
                onClick={(e) => handleAnchorClick(e, item.href)}
                className="relative px-4 py-2 font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-md"
              >
                {isHovered && (
                  <motion.span
                    layoutId="header-nav-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-md bg-light-surface-container border border-light-outline-variant/60"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <motion.a
            href="#contact"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 420, damping: 24 }}
            onClick={(e) => {
              e.preventDefault();
              handleBookClick();
            }}
            className="inline-flex items-center justify-center min-h-[44px] rounded-md bg-light-lime-container text-light-on-lime-container px-4 py-2 sm:px-5 sm:py-2.5 font-label text-body-sm sm:text-label-lg font-semibold border border-light-on-lime-container/20 hover:bg-light-primary hover:text-light-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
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
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-lime-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change shrink-0"
          >
            {menuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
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
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-light-outline-variant bg-light-surface-container-low"
          >
            <nav
              aria-label="Mobile"
              className="px-gutter-md lg:px-page-margin py-gutter-md flex flex-col gap-1"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleAnchorClick(e, item.href)}
                  className="min-h-[44px] flex items-center py-2 font-label text-label-lg text-light-on-surface hover:text-light-lime transition-colors duration-state-change"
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
                className="mt-2 inline-flex items-center justify-center min-h-[44px] rounded-md bg-light-lime-container text-light-on-lime-container px-gutter-lg py-3 font-label text-label-lg border border-light-on-lime-container/20 hover:bg-light-primary hover:text-light-on-primary transition-colors duration-state-change"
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
