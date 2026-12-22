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

function ServiceIcon({ icon }: { icon: ServiceItem['icon'] }) {
  const className = 'w-5 h-5 text-light-on-surface-variant shrink-0';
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
        className="border-t border-light-outline-variant bg-light-surface-container-low"
      >
        <div className="max-w-[1240px] mx-auto px-gutter-md lg:px-page-margin py-section-sm lg:py-section flex flex-col gap-gutter-lg lg:gap-gutter-xl">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-sm lg:gap-gutter-lg items-end">
            <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
              <span className="font-mono text-label-sm text-light-lime">
                01 / The problem
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
                Most brands don’t have a traffic problem. They have a leakage
                problem.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Traffic is only expensive when it leaks. We find where the money
                escapes — then fix it in order of impact.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md lg:gap-gutter-lg items-stretch">
            {LEAK_CARDS.map((card) => (
              <StaggerItem key={card.index} className="h-full">
                <motion.article
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full flex flex-col justify-between gap-gutter-sm lg:gap-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary/60 transition-colors duration-state-change p-gutter-md lg:p-gutter-lg"
                >
                  <header className="flex flex-col gap-gutter-xs">
                    <span className="font-mono text-label-sm text-light-lime">
                      {card.index}
                    </span>
                    <h3 className="font-headline text-title-lg text-light-on-surface">
                      {card.title}
                    </h3>
                  </header>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {card.description}
                  </p>
                  <footer className="pt-gutter-xs lg:pt-gutter-sm">
                    <a
                      href={card.targetHref}
                      onClick={(e) => {
                        onSelectService(card.suggestedService);
                        if (card.targetHref.startsWith('#')) {
                          e.preventDefault();
                          scrollTo(card.targetHref, { offset: -72 });
                        }
                      }}
                      className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface hover:text-light-lime transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
                    >
                      <span>{card.actionLabel}</span>
                      <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
                    </a>
                  </footer>
                </motion.article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 02 Selected work */}
      <section id="work" className="border-t border-light-outline-variant">
        <div className="max-w-[1240px] mx-auto px-gutter-md lg:px-page-margin py-section-sm lg:py-section flex flex-col gap-gutter-lg lg:gap-gutter-xl">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-sm lg:gap-gutter-lg items-end">
            <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
              <span className="font-mono text-label-sm text-light-lime">
                02 / Selected work
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
                Real stores, built to sell.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                No invented results. Here is what we built and the problem it
                solves — the live stores are one click away.
              </p>
            </div>
          </Reveal>

          <StaggerGrid
            stagger={0.06}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md lg:gap-gutter-lg items-stretch"
          >
            {WORK_ITEMS.map((item) => {
              const isHighlighted = activeBrandSlug === item.slug;
              return (
                <StaggerItem key={item.slug} className="h-full">
                  <motion.a
                    id={`work-${item.slug}`}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className={`group h-full flex flex-col rounded-md border overflow-hidden transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                      isHighlighted
                        ? 'bg-light-lime-container/25 border-light-primary'
                        : 'bg-light-surface-container-lowest border-light-outline-variant hover:border-light-primary hover:bg-light-surface-container-low'
                    }`}
                  >
                    <div className="w-full overflow-hidden border-b border-light-outline-variant bg-light-surface-container">
                      <img
                        src={item.thumbnailSrc}
                        alt={`${item.name} homepage preview`}
                        loading="lazy"
                        className="w-full h-auto block transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between gap-gutter-sm lg:gap-gutter-md p-gutter-md lg:p-gutter-lg">
                      <header className="flex items-start justify-between gap-gutter-sm lg:gap-gutter-md">
                        <div className="flex flex-col gap-gutter-xs min-w-0">
                          <span className="font-mono text-label-sm text-light-on-surface-variant truncate">
                            {item.index} · {item.domain}
                          </span>
                          <h3 className="font-headline text-title-lg text-light-on-surface">
                            {item.name}
                          </h3>
                          <p className="font-body text-body-sm text-light-lime">
                            {item.category}
                          </p>
                        </div>
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-surface-container text-light-on-surface group-hover:bg-light-lime-container group-hover:text-light-on-lime-container transition-colors duration-state-change shrink-0">
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </span>
                      </header>
                      <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                        {item.description}
                      </p>
                    </div>
                  </motion.a>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          <Reveal className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-md lg:p-gutter-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
            <span className="font-headline text-title-lg text-light-on-surface">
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
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-light-lime-container text-light-on-lime-container px-gutter-lg py-3 sm:py-2.5 font-label text-label-lg border border-light-on-lime-container/20 hover:bg-light-primary hover:text-light-on-primary transition-colors duration-state-change whitespace-nowrap"
            >
              Book a growth review
            </motion.a>
          </Reveal>
        </div>
      </section>

      {/* 03 Services */}
      <section
        id="services"
        className="border-t border-light-outline-variant bg-light-surface-container-low"
      >
        <div className="max-w-[1240px] mx-auto px-gutter-md lg:px-page-margin py-section-sm lg:py-section flex flex-col gap-gutter-lg lg:gap-gutter-xl">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-sm lg:gap-gutter-lg items-end">
            <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
              <span className="font-mono text-label-sm text-light-lime">
                03 / Services
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
                Four systems. One team.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Each is a system with a measurable job. Use one, or use all four
                together — they’re built to connect.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md lg:gap-gutter-lg items-stretch">
            {SERVICES.map((service) => (
              <StaggerItem key={service.index} className="h-full">
                <motion.article
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary/60 transition-colors duration-state-change p-gutter-md lg:p-gutter-lg flex flex-col gap-gutter-md"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-label-sm text-light-lime">
                      {service.index}
                    </span>
                    <ServiceIcon icon={service.icon} />
                  </div>
                  <div>
                    <h3 className="font-headline text-title-lg lg:text-headline-md text-light-on-surface mb-gutter-xs">
                      {service.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant text-balance">
                      {service.subtitle}
                    </p>
                  </div>
                  <ul className="pt-gutter-sm border-t border-light-outline-variant flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-center gap-gutter-sm">
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-light-lime shrink-0"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Delivered Order System */}
      <section
        id="delivered-orders"
        className="max-w-[1240px] mx-auto px-gutter-md lg:px-page-margin py-section-sm lg:py-section"
      >
        <Reveal
          y={24}
          className="rounded-lg bg-light-primary text-light-on-primary p-gutter-lg lg:p-section-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center"
        >
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="self-start inline-flex items-center rounded-full bg-light-lime-container text-light-on-lime-container px-3 py-1 font-mono text-label-sm">
              Delivered Order System
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-primary text-balance">
              Selling on Facebook? Stop losing paid orders before delivery.
            </h2>
            <p className="font-body text-body-md lg:text-body-lg text-light-on-primary/85 text-pretty">
              Every order you lose after the ad click is money you already paid
              for. We run the order flow so more of it gets delivered.
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-md lg:pt-gutter-sm">
              <motion.a
                href="#contact"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={(e) => {
                  e.preventDefault();
                  onBookReview('Delivered Order System (Facebook sellers)');
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-lime-container text-light-on-lime-container px-gutter-lg py-3 font-label text-label-lg hover:bg-light-surface-container-lowest transition-colors duration-state-change whitespace-nowrap"
              >
                <span>See the 14 day pilot</span>
                <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
              </motion.a>
            </div>
            <p className="font-mono text-label-sm text-light-on-primary-container">
              Pilot starts at 7,500 taka for qualified Bangladesh sellers.
            </p>
          </div>

          <StaggerGrid className="lg:col-span-6 flex flex-col gap-gutter-sm" stagger={0.07}>
            {DELIVERED_FEATURES.map((feature) => (
              <StaggerItem key={feature.title}>
                <div className="rounded bg-light-primary-container p-gutter-md flex items-start gap-gutter-sm lg:gap-gutter-md">
                  <CheckCircle2
                    className="w-5 h-5 text-light-lime-container mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-headline text-title-md text-light-on-primary">
                      {feature.title}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-primary/80 text-balance">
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
