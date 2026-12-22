import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  MousePointerClick,
  Store,
  Video,
} from 'lucide-react';
import {
  DELIVERED_FEATURES,
  LEAK_CARDS,
  SERVICES,
  WORK_ITEMS,
  type ServiceItem,
} from '../data/content';
import { Reveal, StaggerGrid, StaggerItem } from './MotionPrimitives';
import { useSmoothScroll } from './SmoothScroll';

interface ProblemWorkServicesProps {
  activeBrandSlug: string | null;
  onSelectService: (serviceOption: string) => void;
  onBookReview: (serviceOption?: string) => void;
}

const WORK_TAG_STYLES: Record<string, string> = {
  skinlookbd: 'bg-mdb-accent-pink text-mdb-ink',
  boibarta: 'bg-mdb-accent-blue text-white',
  perfumeheaven: 'bg-mdb-accent-purple text-white',
  glamelabd: 'bg-mdb-green-dark text-white',
  foreignhaat: 'bg-mdb-accent-orange text-mdb-ink',
  ourcosmeticsbd: 'bg-mdb-teal text-white',
};

function ServiceIcon({ icon }: { icon: ServiceItem['icon'] }) {
  const className = 'w-5 h-5 text-mdb-green-dark shrink-0';
  switch (icon) {
    case 'store':
      return <Store className={className} aria-hidden="true" />;
    case 'target':
      return <MousePointerClick className={className} aria-hidden="true" />;
    case 'video':
      return <Video className={className} aria-hidden="true" />;
    case 'code':
      return <Code2 className={className} aria-hidden="true" />;
  }
}

export function ProblemWorkServices({
  activeBrandSlug,
  onSelectService,
  onBookReview,
}: ProblemWorkServicesProps) {
  const { scrollTo } = useSmoothScroll();

  return (
    <>
      {/* 01 The problem */}
      <section
        id="problem"
        className="border-b border-mdb-hairline bg-mdb-surface"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-24 flex flex-col gap-10 lg:gap-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-end">
            <div className="lg:col-span-7 flex flex-col gap-3">
              <span className="text-[11px] font-semibold tracking-[0.09em] uppercase text-mdb-green-dark">
                01. The problem
              </span>
              <h2 className="font-headline text-[30px] leading-[1.2] tracking-[-0.02em] lg:text-[42px] lg:leading-[1.16] font-medium text-mdb-ink text-balance">
                Most brands don’t have a traffic problem. They have a leakage
                problem.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[16px] leading-[1.55] text-mdb-slate text-pretty">
                Traffic is only expensive when it leaks. We find where the money
                escapes, then fix it in order of impact.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="border-t border-mdb-hairline divide-y divide-mdb-hairline">
            {LEAK_CARDS.map((card) => (
              <StaggerItem key={card.index}>
                <article className="py-6 lg:py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start md:items-center">
                  <span className="md:col-span-1 font-mono text-[13px] font-medium text-mdb-green-dark tabular-nums">
                    {card.index}
                  </span>
                  <h3 className="md:col-span-3 font-headline text-[20px] leading-[1.3] font-medium text-mdb-ink">
                    {card.title}
                  </h3>
                  <p className="md:col-span-5 text-[15px] leading-[1.55] text-mdb-slate text-pretty">
                    {card.description}
                  </p>
                  <div className="md:col-span-3 md:flex md:justify-end">
                    <a
                      href={card.targetHref}
                      onClick={(e) => {
                        onSelectService(card.suggestedService);
                        if (card.targetHref.startsWith('#')) {
                          e.preventDefault();
                          scrollTo(card.targetHref, { offset: -64 });
                        }
                      }}
                      className="inline-flex items-center gap-1.5 min-h-[44px] text-[14px] font-semibold text-mdb-green-dark hover:text-mdb-ink transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mdb-green-dark rounded-sm whitespace-nowrap"
                    >
                      <span>{card.actionLabel}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 02 Selected work (catalog card grid with colored category tags) */}
      <section id="work" className="border-b border-mdb-hairline bg-mdb-canvas">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-24 flex flex-col gap-10 lg:gap-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-end">
            <div className="lg:col-span-7 flex flex-col gap-3">
              <span className="text-[11px] font-semibold tracking-[0.09em] uppercase text-mdb-green-dark">
                02. Selected work
              </span>
              <h2 className="font-headline text-[30px] leading-[1.2] tracking-[-0.02em] lg:text-[42px] lg:leading-[1.16] font-medium text-mdb-ink text-balance">
                Real stores, built to sell.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[16px] leading-[1.55] text-mdb-slate text-pretty">
                No invented results. Here is what we built and the problem it
                solves. The live stores are one click away.
              </p>
            </div>
          </Reveal>

          <StaggerGrid
            stagger={0.06}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
          >
            {WORK_ITEMS.map((item) => {
              const isHighlighted = activeBrandSlug === item.slug;
              const tagClass =
                WORK_TAG_STYLES[item.slug] ?? 'bg-mdb-teal text-white';

              return (
                <StaggerItem key={item.slug} className="h-full">
                  <motion.a
                    id={`work-${item.slug}`}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className={`group h-full flex flex-col rounded-[12px] border overflow-hidden transition-all duration-150 hover:shadow-[var(--shadow-mdb-card)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mdb-green-dark ${
                      isHighlighted
                        ? 'bg-mdb-surface-feature border-2 border-mdb-green'
                        : 'bg-mdb-canvas border-mdb-hairline hover:border-mdb-hairline-strong'
                    }`}
                  >
                    <div className="w-full overflow-hidden border-b border-mdb-hairline bg-mdb-surface-soft">
                      <img
                        src={item.thumbnailSrc}
                        alt={`${item.name} homepage preview`}
                        width={item.width}
                        height={item.height}
                        loading="lazy"
                        className="w-full h-auto block transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between gap-4 p-6">
                      <div className="flex flex-col gap-3">
                        <div className="flex items-start justify-between gap-3">
                          <span
                            className={`inline-flex items-center rounded-[4px] px-2 py-0.5 text-[11px] font-semibold tracking-[0.04em] uppercase ${tagClass}`}
                          >
                            {item.category}
                          </span>
                          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-mdb-surface-soft text-mdb-ink group-hover:bg-mdb-green group-hover:text-mdb-on-primary transition-colors duration-150 shrink-0">
                            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                          </span>
                        </div>
                        <div className="flex flex-col gap-1">
                          <h3 className="font-headline text-[20px] leading-[1.3] font-medium text-mdb-ink">
                            {item.name}
                          </h3>
                          <span className="font-mono text-[12px] text-mdb-steel">
                            {item.domain}
                          </span>
                        </div>
                      </div>
                      <p className="text-[14px] leading-[1.55] text-mdb-slate text-pretty">
                        {item.description}
                      </p>
                    </div>
                  </motion.a>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          <Reveal className="pt-6 border-t border-mdb-hairline flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <span className="font-headline text-[20px] font-medium text-mdb-ink">
              Your brand could be next.
            </span>
            <motion.a
              href="#contact"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={(e) => {
                e.preventDefault();
                onBookReview();
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] rounded-full bg-mdb-green text-mdb-on-primary px-6 py-2.5 text-[14px] font-semibold hover:bg-mdb-primary-deep active:bg-mdb-primary-pressed transition-colors duration-150 whitespace-nowrap"
            >
              Book a growth review
            </motion.a>
          </Reveal>
        </div>
      </section>

      {/* 03 Services */}
      <section
        id="services"
        className="border-b border-mdb-hairline bg-mdb-surface"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-24 flex flex-col gap-10 lg:gap-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-end">
            <div className="lg:col-span-7 flex flex-col gap-3">
              <span className="text-[11px] font-semibold tracking-[0.09em] uppercase text-mdb-green-dark">
                03. Services
              </span>
              <h2 className="font-headline text-[30px] leading-[1.2] tracking-[-0.02em] lg:text-[42px] lg:leading-[1.16] font-medium text-mdb-ink text-balance">
                Four systems. One team.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[16px] leading-[1.55] text-mdb-slate text-pretty">
                Each is a system with a measurable job. Use one, or use all four
                together. They are built to connect.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {SERVICES.map((service) => (
              <StaggerItem key={service.index} className="h-full">
                <article className="h-full rounded-[12px] bg-mdb-canvas border border-mdb-hairline p-6 lg:p-8 flex flex-col gap-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[12px] font-semibold text-mdb-green-dark tabular-nums">
                      {service.index}
                    </span>
                    <span className="w-10 h-10 rounded-[8px] bg-mdb-surface-feature border border-mdb-green-soft flex items-center justify-center">
                      <ServiceIcon icon={service.icon} />
                    </span>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-headline text-[22px] lg:text-[24px] leading-[1.3] font-medium text-mdb-ink">
                      {service.title}
                    </h3>
                    <p className="text-[15px] leading-[1.55] text-mdb-slate text-balance">
                      {service.subtitle}
                    </p>
                  </div>
                  <ul className="pt-4 border-t border-mdb-hairline-soft flex flex-col gap-2.5 text-[15px] text-mdb-ink">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-center gap-2.5">
                        <CheckCircle2
                          className="w-4 h-4 text-mdb-green-dark shrink-0"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Delivered Order System dark CTA showcase band */}
      <section
        id="delivered-orders"
        className="bg-mdb-canvas py-14 lg:py-20 px-4 sm:px-6 lg:px-8"
      >
        <Reveal
          y={20}
          className="max-w-[1280px] mx-auto rounded-[16px] bg-mdb-teal-deep text-mdb-on-dark bg-[radial-gradient(ellipse_at_bottom_left,rgba(0,104,74,0.32),transparent_58%)] p-6 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
        >
          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className="self-start inline-flex items-center rounded-full bg-mdb-green text-mdb-on-primary px-3 py-1 text-[12px] font-semibold">
              Delivered Order System
            </span>
            <h2 className="font-headline text-[30px] leading-[1.18] tracking-[-0.02em] lg:text-[40px] lg:leading-[1.15] font-medium text-mdb-on-dark text-balance">
              Selling on Facebook? Stop losing paid orders before delivery.
            </h2>
            <p className="text-[16px] lg:text-[17px] leading-[1.55] text-mdb-on-dark-muted text-pretty">
              Every order you lose after the ad click is money you already paid
              for. We run the order flow so more of it gets delivered.
            </p>
            <div className="pt-1">
              <motion.a
                href="#contact"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={(e) => {
                  e.preventDefault();
                  onBookReview('Delivered Order System (Facebook sellers)');
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-[46px] gap-2 rounded-full bg-mdb-green text-mdb-on-primary px-7 py-3 text-[14px] font-semibold hover:bg-mdb-primary-deep active:bg-mdb-primary-pressed transition-colors duration-150 whitespace-nowrap"
              >
                <span>See the 14 day pilot</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </motion.a>
            </div>
            <p className="font-mono text-[12px] text-mdb-green">
              Pilot starts at 7,500 taka for qualified Bangladesh sellers.
            </p>
          </div>

          <StaggerGrid className="lg:col-span-6 flex flex-col gap-3" stagger={0.06}>
            {DELIVERED_FEATURES.map((feature) => (
              <StaggerItem key={feature.title}>
                <div className="rounded-[12px] bg-mdb-teal-card border border-[#1f3b4a] p-4 sm:p-5 flex items-start gap-3.5">
                  <CheckCircle2
                    className="w-5 h-5 text-mdb-green mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-headline text-[16px] font-semibold text-mdb-on-dark">
                      {feature.title}
                    </h3>
                    <p className="text-[14px] leading-[1.5] text-mdb-on-dark-muted text-balance">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </Reveal>
      </section>
    </>
  );
}
