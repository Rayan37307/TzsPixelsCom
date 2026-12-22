import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';
import { TRUSTED_BRANDS } from '../data/content';
import { HeroScene3D } from './HeroScene3D';
import { Reveal } from './MotionPrimitives';
import { useSmoothScroll } from './SmoothScroll';

interface HeroSectionProps {
  activeBrandSlug: string | null;
  onSelectBrand: (slug: string) => void;
  onBookReview: () => void;
}

export function HeroSection({
  activeBrandSlug,
  onSelectBrand,
  onBookReview,
}: HeroSectionProps) {
  const { scrollTo } = useSmoothScroll();

  return (
    <section className="max-w-[1240px] mx-auto px-gutter-md lg:px-page-margin pt-gutter-xl pb-section-sm lg:pt-14 lg:pb-section-sm">
      {/* Split Hero: Copy + Interactive 3D Scene */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
        {/* Hero Copy */}
        <div className="lg:col-span-6 flex flex-col gap-gutter-md lg:gap-gutter-lg">
          <Reveal immediate y={12} delay={0.02} className="flex items-center gap-gutter-sm">
            <span
              role="status"
              aria-label="Active commerce partner"
              className="inline-block w-2.5 h-2.5 rounded-full bg-light-lime shrink-0"
            />
            <span className="font-mono text-label-sm uppercase text-light-lime">
              Commerce growth partner
            </span>
          </Reveal>

          <Reveal immediate y={18} delay={0.08}>
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
              We turn online stores into profit engines.
            </h1>
          </Reveal>

          <Reveal immediate y={16} delay={0.14}>
            <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant max-w-xl text-pretty">
              One senior team for your store, ads, content and software. Built for
              brands that care about delivered orders and money kept — not vanity
              metrics.
            </p>
          </Reveal>

          <Reveal
            immediate
            y={14}
            delay={0.2}
            className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-gutter-sm sm:gap-gutter-md pt-gutter-xs"
          >
            <motion.a
              href="#contact"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.16 }}
              onClick={(e) => {
                e.preventDefault();
                onBookReview();
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-lime-container text-light-on-lime-container px-gutter-lg py-3 font-label text-label-lg border border-light-on-lime-container/20 hover:bg-light-primary hover:text-light-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap"
            >
              Book a growth review
            </motion.a>

            <motion.a
              href="#work"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.16 }}
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#work', { offset: -72 });
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-surface-container-lowest text-light-on-surface px-gutter-lg py-3 font-label text-label-lg border border-light-outline-variant hover:border-light-primary hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap"
            >
              See the work
            </motion.a>
          </Reveal>

          <Reveal immediate y={12} delay={0.26}>
            <p className="font-body text-body-sm text-light-on-surface-variant flex items-start sm:items-center gap-gutter-sm">
              <Clock
                className="w-4 h-4 text-light-lime shrink-0 mt-0.5 sm:mt-0"
                aria-hidden="true"
              />
              <span>
                Senior partner replies within 4 business hours. No pitch deck. No
                obligation.
              </span>
            </p>
          </Reveal>
        </div>

        {/* Interactive Three.js 3D Monogram Scene */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 w-full"
        >
          <HeroScene3D />
        </motion.div>
      </div>

      {/* Trusted by brand logos — always-sliding infinite marquee */}
      <Reveal
        y={16}
        delay={0.08}
        className="mt-section-sm lg:mt-16 pt-gutter-md lg:pt-gutter-lg border-t border-light-outline-variant flex flex-col gap-gutter-md"
      >
        <span className="font-mono text-label-sm uppercase text-light-on-surface-variant">
          <span className="sm:hidden">Trusted by brands</span>
          <span className="hidden sm:inline">Trusted by growing online brands</span>
        </span>

        <div className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-16 bg-gradient-to-r from-light-surface to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-16 bg-gradient-to-l from-light-surface to-transparent"
          />

          <div className="flex w-max animate-brand-marquee">
            {[0, 1].map((copyIdx) => (
              <div
                key={copyIdx}
                aria-hidden={copyIdx === 1}
                className="flex items-stretch gap-gutter-sm lg:gap-gutter-md pr-gutter-sm lg:pr-gutter-md shrink-0"
              >
                {TRUSTED_BRANDS.map((brand) => {
                  const isHighlighted = activeBrandSlug === brand.slug;

                  return (
                    <button
                      key={`${copyIdx}-${brand.slug}`}
                      type="button"
                      tabIndex={copyIdx === 1 ? -1 : 0}
                      onClick={() => onSelectBrand(brand.slug)}
                      aria-label={
                        brand.hasWorkCard
                          ? `${brand.name} — view project details`
                          : brand.name
                      }
                      className={`group w-[190px] sm:w-[230px] lg:w-[250px] h-20 lg:h-24 shrink-0 rounded-md border px-gutter-md py-4 lg:px-gutter-lg lg:py-5 flex items-center justify-center transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                        isHighlighted
                          ? 'bg-light-lime-container/25 border-light-primary'
                          : 'bg-light-surface-container-lowest border-light-outline-variant hover:border-light-primary'
                      }`}
                    >
                      <img
                        src={brand.logoSrc}
                        alt={copyIdx === 1 ? '' : brand.name}
                        className={`max-h-9 lg:max-h-11 w-auto max-w-full object-contain transition-transform duration-state-change group-hover:scale-[1.03] ${
                          brand.isLightText ? 'brightness-0 opacity-90' : ''
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
