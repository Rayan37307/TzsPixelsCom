import { motion } from 'framer-motion';
import { TRUSTED_BRANDS } from '../data/content';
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
    <section>
      {/* Deep teal centered hero band */}
      <div className="bg-mdb-teal-deep text-mdb-on-dark bg-[radial-gradient(ellipse_at_top,rgba(0,104,74,0.34),transparent_60%)]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 lg:pt-28 lg:pb-32">
          <div className="max-w-4xl mx-auto text-center flex flex-col items-center gap-6">
            <Reveal immediate y={16} delay={0.04}>
              <h1 className="font-headline text-[38px] leading-[1.08] tracking-[-0.03em] sm:text-[56px] lg:text-[72px] lg:leading-[1.06] font-medium text-mdb-on-dark text-balance">
                We turn online stores into{' '}
                <span className="text-mdb-green whitespace-nowrap">
                  profit engines.
                </span>
              </h1>
            </Reveal>

            <Reveal immediate y={14} delay={0.1}>
              <p className="text-[16px] leading-[1.55] sm:text-[18px] sm:leading-[1.55] text-mdb-on-dark-muted max-w-2xl text-pretty">
                One senior team for your store, ads, content and software. Built
                for brands that care about delivered orders and money kept, not
                vanity metrics.
              </p>
            </Reveal>

            <Reveal
              immediate
              y={12}
              delay={0.16}
              className="w-full sm:w-auto flex flex-col sm:flex-row sm:items-center justify-center gap-3 sm:gap-4 pt-2"
            >
              <motion.a
                href="#contact"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => {
                  e.preventDefault();
                  onBookReview();
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-[46px] rounded-full bg-mdb-green text-mdb-on-primary px-7 py-3 text-[14px] font-semibold hover:bg-mdb-primary-deep active:bg-mdb-primary-pressed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-mdb-teal-deep focus-visible:ring-mdb-green transition-colors duration-150 whitespace-nowrap"
              >
                Book a growth review
              </motion.a>

              <motion.a
                href="#work"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#work', { offset: -64 });
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-[46px] rounded-full bg-transparent text-mdb-on-dark px-7 py-3 text-[14px] font-semibold border border-[#3a5566] hover:border-mdb-green hover:text-mdb-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-mdb-teal-deep focus-visible:ring-mdb-green transition-colors duration-150 whitespace-nowrap"
              >
                See the work
              </motion.a>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Brand logo marquee on crisp surface below dark hero */}
      <div className="bg-mdb-canvas border-b border-mdb-hairline">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10 flex flex-col gap-5">
          <span className="text-[12px] font-semibold tracking-[0.08em] uppercase text-mdb-steel">
            <span className="sm:hidden">Brands we work with</span>
            <span className="hidden sm:inline">
              Online brands we have built and supported
            </span>
          </span>

          <div className="relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-16 bg-gradient-to-r from-mdb-canvas to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-16 bg-gradient-to-l from-mdb-canvas to-transparent"
            />

            <div className="flex w-max animate-brand-marquee">
              {[0, 1].map((copyIdx) => (
                <div
                  key={copyIdx}
                  aria-hidden={copyIdx === 1}
                  className="flex items-stretch gap-3 lg:gap-4 pr-3 lg:pr-4 shrink-0"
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
                        className={`group w-[190px] sm:w-[224px] lg:w-[244px] h-[76px] lg:h-[88px] shrink-0 rounded-[12px] border px-4 py-3.5 lg:px-6 lg:py-4 flex items-center justify-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mdb-green-dark ${
                          isHighlighted
                            ? 'bg-mdb-surface-feature border-mdb-green-dark'
                            : 'bg-mdb-surface border-mdb-hairline hover:border-mdb-green-dark'
                        }`}
                      >
                        <img
                          src={brand.logoSrc}
                          alt={copyIdx === 1 ? '' : brand.name}
                          width={brand.width}
                          height={brand.height}
                          loading="eager"
                          className={`max-h-9 lg:max-h-10 w-auto max-w-full object-contain transition-transform duration-200 group-hover:scale-[1.03] ${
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
        </div>
      </div>
    </section>
  );
}
