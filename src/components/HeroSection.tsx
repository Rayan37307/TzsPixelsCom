import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';
import { TRUSTED_BRANDS } from '../data/content';
import { Reveal } from './MotionPrimitives';
import { useSmoothScroll } from './SmoothScroll';

interface HeroSectionProps {
  activeBrandSlug: string | null;
  onSelectBrand: (slug: string) => void;
  onBookReview: () => void;
}

const HERO_FACTS = [
  {
    term: 'Scope',
    detail: 'Store, ads, content and software under one team',
  },
  {
    term: 'Reply time',
    detail: 'Direct from a senior partner within 4 business hours',
  },
  {
    term: 'Ownership',
    detail: 'Code, ad accounts, 3D files and footage stay yours',
  },
  {
    term: 'Commitment',
    detail: 'Written quote before any paid work starts',
  },
] as const;

export function HeroSection({
  activeBrandSlug,
  onSelectBrand,
  onBookReview,
}: HeroSectionProps) {
  const { scrollTo } = useSmoothScroll();

  return (
    <section className="bg-light-surface">
      <div className="max-w-[1240px] mx-auto px-gutter-md lg:px-page-margin pt-12 pb-section-sm lg:pt-20 lg:pb-16">
        {/* Asymmetric editorial hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-12 items-end">
          <div className="lg:col-span-8 flex flex-col gap-gutter-md lg:gap-6">
            <Reveal immediate y={16} delay={0.04}>
              <h1 className="font-headline text-[38px] leading-[1.06] tracking-[-0.035em] sm:text-[54px] lg:text-[68px] lg:leading-[1.03] font-bold text-light-on-surface text-balance">
                We turn online stores into{' '}
                <span className="relative inline-block whitespace-nowrap">
                  <motion.span
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.35,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute inset-x-[-4px] bottom-[4px] sm:bottom-[6px] h-[34%] origin-left rounded-[4px] bg-light-lime-container -z-10"
                  />
                  <span>profit engines.</span>
                </span>
              </h1>
            </Reveal>

            <Reveal immediate y={14} delay={0.12}>
              <p className="font-body text-body-md sm:text-body-lg lg:text-[19px] lg:leading-[29px] text-light-on-surface-variant max-w-2xl text-pretty">
                One senior team for your store, ads, content and software. Built
                for brands that care about delivered orders and money kept, not
                vanity metrics.
              </p>
            </Reveal>

            <Reveal
              immediate
              y={12}
              delay={0.18}
              className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 pt-1"
            >
              <motion.a
                href="#contact"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                onClick={(e) => {
                  e.preventDefault();
                  onBookReview();
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-[48px] rounded-md bg-light-primary text-light-on-primary px-7 py-3.5 font-label text-label-lg hover:bg-light-lime-container hover:text-light-on-lime-container border border-light-primary hover:border-light-on-lime-container/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-200 whitespace-nowrap"
              >
                Book a growth review
              </motion.a>

              <motion.a
                href="#work"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#work', { offset: -72 });
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-[48px] rounded-md bg-light-surface-container-lowest text-light-on-surface px-7 py-3.5 font-label text-label-lg border border-light-outline-variant hover:border-light-primary hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-200 whitespace-nowrap"
              >
                See the work
              </motion.a>
            </Reveal>

            <Reveal immediate y={10} delay={0.24}>
              <p className="font-body text-body-sm text-light-on-surface-variant flex items-start sm:items-center gap-2">
                <Clock className="w-4 h-4 text-light-lime shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
                <span>
                  Senior partner replies within 4 business hours. No pitch deck.
                  No obligation.
                </span>
              </p>
            </Reveal>
          </div>

          {/* Right typographic hairline summary (no nested icon boxes or bento grid) */}
          <Reveal immediate y={16} delay={0.18} className="lg:col-span-4">
            <dl className="border-t border-light-outline-variant divide-y divide-light-outline-variant">
              {HERO_FACTS.map((fact) => (
                <div key={fact.term} className="py-3.5 flex flex-col gap-0.5">
                  <dt className="font-mono text-label-sm text-light-lime">
                    {fact.term}
                  </dt>
                  <dd className="font-body text-body-sm text-light-on-surface">
                    {fact.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Brand logo strip (always-sliding infinite marquee per explicit owner preference) */}
        <Reveal
          y={16}
          delay={0.08}
          className="mt-12 lg:mt-16 pt-gutter-md lg:pt-gutter-lg border-t border-light-outline-variant flex flex-col gap-gutter-md"
        >
          <span className="font-mono text-label-sm text-light-on-surface-variant">
            <span className="sm:hidden">Brands we work with</span>
            <span className="hidden sm:inline">Online brands we have built and supported</span>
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
                            ? `${brand.name}: view project details`
                            : brand.name
                        }
                        className={`group w-[190px] sm:w-[230px] lg:w-[250px] h-20 lg:h-24 shrink-0 rounded-md border px-gutter-md py-4 lg:px-gutter-lg lg:py-5 flex items-center justify-center transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                          isHighlighted
                            ? 'bg-light-lime-container/25 border-light-primary'
                            : 'bg-light-surface-container-lowest border-light-outline-variant hover:border-light-primary'
                        }`}
                      >
                        <img
                          src={brand.logoSrc}
                          alt={copyIdx === 1 ? '' : brand.name}
                          width={brand.width}
                          height={brand.height}
                          loading="eager"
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
      </div>
    </section>
  );
}
