export interface NavItem {
  label: string;
  href: string;
}

export interface BrandItem {
  name: string;
  domain?: string;
  slug: string;
  logoSrc: string;
  isLightText?: boolean;
  hasWorkCard?: boolean;
}

export interface LeakCardItem {
  index: string;
  title: string;
  description: string;
  actionLabel: string;
  targetHref: string;
  suggestedService: string;
}

export interface WorkItem {
  index: string;
  domain: string;
  href: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  thumbnailSrc: string;
}

export interface ServiceItem {
  index: string;
  title: string;
  subtitle: string;
  icon: 'store' | 'target' | 'video' | 'code';
  points: string[];
  formOption: string;
}

export interface DeliveredFeature {
  title: string;
  description: string;
}

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
  meta: string;
}

export interface PromiseItem {
  title: string;
  description: string;
  icon: 'badge-check' | 'wallet' | 'key' | 'messages';
}

export interface PricingTier {
  label: string;
  title: string;
  description: string;
  ctaLabel: string;
  highlighted?: boolean;
  formOption: string;
}

export interface InsightItem {
  status: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Delivered Orders', href: '#delivered-orders' },
  { label: 'About', href: '#why-tzs' },
  { label: 'Insights', href: '#insights' },
];

export const TRUSTED_BRANDS: BrandItem[] = [
  {
    name: 'Skin Look BD',
    domain: 'skinlookbd.com',
    slug: 'skinlookbd',
    logoSrc: '/assets/aistudio/skinlookbd_32d97da6.webp',
    hasWorkCard: true,
  },
  {
    name: 'Boibarta',
    domain: 'boibarta.com',
    slug: 'boibarta',
    logoSrc: '/assets/aistudio/boibarta_bab4168a.webp',
    hasWorkCard: true,
  },
  {
    name: 'Perfume Heaven',
    domain: 'perfumeheaven.com.bd',
    slug: 'perfumeheaven',
    logoSrc: '/assets/aistudio/perfumeheaven_80209711.webp',
    isLightText: true,
    hasWorkCard: true,
  },
  {
    name: 'Glamela BD',
    domain: 'glamelabd.com',
    slug: 'glamelabd',
    logoSrc: '/assets/aistudio/glamelabd_01d7c3aa.webp',
    hasWorkCard: true,
  },
  {
    name: 'Dot & Key Skincare',
    slug: 'dotandkey',
    logoSrc: '/assets/aistudio/dotandkey_041c6584.webp',
  },
  {
    name: 'Shajba',
    slug: 'shajba',
    logoSrc: '/assets/aistudio/shajba_fbeacb6e.webp',
  },
  {
    name: 'Innovist Bangladesh',
    slug: 'innovistbd',
    logoSrc: '/assets/aistudio/innovistbd_946fb41d.webp',
    isLightText: true,
  },
  {
    name: 'WishCare BD',
    slug: 'wishcarebd',
    logoSrc: '/assets/aistudio/wishcarebd_37300ec8.webp',
  },
  {
    name: 'TZS International',
    slug: 'tzsinternational',
    logoSrc: '/assets/aistudio/tzsinternational_3047881c.webp',
  },
];

export const LEAK_CARDS: LeakCardItem[] = [
  {
    index: '01',
    title: 'Store leak',
    description:
      'Visitors arrive and don’t buy. The store doesn’t answer their questions or earn their trust.',
    actionLabel: 'Fix the store',
    targetHref: '#services',
    suggestedService: 'Ecommerce Growth',
  },
  {
    index: '02',
    title: 'Ad leak',
    description:
      'Clicks don’t become profit. Spend chases traffic that never turns into kept money.',
    actionLabel: 'Fix the ads',
    targetHref: '#services',
    suggestedService: 'Digital Marketing',
  },
  {
    index: '03',
    title: 'Content leak',
    description:
      'Creative doesn’t stop the scroll. It explains instead of selling, or was never tested.',
    actionLabel: 'Fix the creative',
    targetHref: '#services',
    suggestedService: 'Content Production',
  },
  {
    index: '04',
    title: 'Order leak',
    description:
      'COD orders fail, return, or never get confirmed. Paid orders slip away after the click.',
    actionLabel: 'Fix the orders',
    targetHref: '#delivered-orders',
    suggestedService: 'Delivered Order System (Facebook sellers)',
  },
];

export const WORK_ITEMS: WorkItem[] = [
  {
    index: '01',
    domain: 'skinlookbd.com',
    href: 'https://skinlookbd.com',
    name: 'Skin Look BD',
    slug: 'skinlookbd',
    category: 'Skincare & beauty store',
    description:
      'A conversion-focused storefront with strong sale structure, search, and category navigation.',
    thumbnailSrc: '/assets/aistudio/image_6072d858.png',
  },
  {
    index: '02',
    domain: 'boibarta.com',
    href: 'https://boibarta.com',
    name: 'Boibarta',
    slug: 'boibarta',
    category: 'Online bookstore',
    description:
      'An online bookstore built around clear category browsing and a simple path to order.',
    thumbnailSrc: '/assets/aistudio/image_70171003.png',
  },
  {
    index: '03',
    domain: 'perfumeheaven.com.bd',
    href: 'https://perfumeheaven.com.bd',
    name: 'Perfume Heaven',
    slug: 'perfumeheaven',
    category: 'Fragrance & beauty store',
    description:
      'A fragrance and beauty storefront with wide category coverage and a simple purchase flow.',
    thumbnailSrc: '/assets/aistudio/image_c2a3feb5.png',
  },
  {
    index: '04',
    domain: 'glamelabd.com',
    href: 'https://glamelabd.com',
    name: 'Glamela BD',
    slug: 'glamelabd',
    category: 'Beauty store',
    description:
      'A beauty storefront built for high-volume browsing across skincare, hair, and makeup.',
    thumbnailSrc: '/assets/aistudio/image_3a9b94b2.png',
  },
  {
    index: '05',
    domain: 'foreignhaat.com',
    href: 'https://foreignhaat.com',
    name: 'Foreign Haat',
    slug: 'foreignhaat',
    category: 'Food & snacks store',
    description:
      'A food and snacks storefront organised by category for quick, low-friction ordering.',
    thumbnailSrc: '/assets/aistudio/image_6c98c6fd.png',
  },
  {
    index: '06',
    domain: 'ourcosmeticsbd.com',
    href: 'https://ourcosmeticsbd.com',
    name: 'Our Cosmetics BD',
    slug: 'ourcosmeticsbd',
    category: 'Cosmetics store',
    description:
      'A cosmetics storefront with a broad brand catalogue and a clear product-to-order flow.',
    thumbnailSrc: '/assets/aistudio/image_2c4129cf.png',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    title: 'Ecommerce Growth',
    subtitle: 'More buyers from the traffic you already have.',
    icon: 'store',
    points: [
      'Checkout & conversion improvements',
      'Repeat customers & retention',
      'Selling into new markets',
      'Marketplaces & social shops',
    ],
    formOption: 'Ecommerce Growth',
  },
  {
    index: '02',
    title: 'Digital Marketing',
    subtitle: 'Ads managed for profit, not clicks.',
    icon: 'target',
    points: [
      'Meta & Google ads',
      'Accurate conversion tracking',
      'Profit-focused budgeting',
      'Search & SEO',
    ],
    formOption: 'Digital Marketing',
  },
  {
    index: '03',
    title: 'Content Production',
    subtitle: 'Creative built to sell, then tested until it does.',
    icon: 'video',
    points: [
      'Video ads',
      '3D product visuals',
      'Creator (UGC) content',
      'Fast creative testing',
    ],
    formOption: 'Content Production',
  },
  {
    index: '04',
    title: 'Software Development',
    subtitle: 'Fast stores and systems that remove manual work.',
    icon: 'code',
    points: [
      'Custom online stores',
      'Inventory & warehouse integrations',
      'Live sales dashboards',
      'Reliable hosting & support',
    ],
    formOption: 'Software Development',
  },
];

export const DELIVERED_FEATURES: DeliveredFeature[] = [
  {
    title: 'Night replies',
    description: 'Answer fast while the buyer is still warm.',
  },
  {
    title: 'COD confirmation',
    description: 'Confirm every order before it ships.',
  },
  {
    title: 'Risky order advance',
    description: 'Take payment early on high-risk orders.',
  },
  {
    title: 'Failed delivery rescue',
    description: 'Recover orders that stall in transit.',
  },
  {
    title: 'Daily owner report',
    description: 'Orders, delivered rate, return rate, profit.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: '01',
    title: 'Growth review',
    description:
      'We look at your store, ads, data and order flow — and tell you where money is escaping.',
    meta: 'Free, qualified brands',
  },
  {
    index: '02',
    title: '14 day audit & plan',
    description:
      'Every leak ranked by money impact. You get a written plan before any work starts.',
    meta: 'Written quote, no lock-in',
  },
  {
    index: '03',
    title: '30 day sprints',
    description: 'Build, launch, measure, improve. You own everything we make.',
    meta: 'Ownership stays with you',
  },
];

export const PROMISES: PromiseItem[] = [
  {
    title: 'Only senior experts',
    description:
      'Experienced people on our own team do your work. No juniors, no outsourcing.',
    icon: 'badge-check',
  },
  {
    title: 'Focused on profit',
    description:
      'We measure success by the money you keep — not just sales, clicks, or impressions.',
    icon: 'wallet',
  },
  {
    title: 'You own everything',
    description:
      'All the code, 3D files and video footage we make belong to you. We hand over everything.',
    icon: 'key',
  },
  {
    title: 'Direct access',
    description:
      'Talk directly to the people doing your work. No account managers, no hand-offs.',
    icon: 'messages',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    label: 'Free',
    title: 'Growth Review',
    description:
      'A senior partner reviews your store, ads and data. You get a clear read on where the leaks are.',
    ctaLabel: 'Book a review',
    formOption: 'Not sure yet',
  },
  {
    label: '7,500 taka · 14 days',
    title: 'Delivered Order Pilot',
    description:
      'For Bangladesh Facebook sellers. We run your order flow and show the improvement in the report.',
    ctaLabel: 'Apply for the pilot',
    highlighted: true,
    formOption: 'Delivered Order System (Facebook sellers)',
  },
  {
    label: 'Custom scope',
    title: 'Growth Sprint',
    description:
      'A scoped build — store, ads, content or software — with a written quote before work starts.',
    ctaLabel: 'Get a quote',
    formOption: 'Ecommerce Growth',
  },
  {
    label: 'Custom retainer',
    title: 'Monthly Partner',
    description:
      'Ongoing senior team across store, ads, content and software. No long lock-in.',
    ctaLabel: 'Talk to us',
    formOption: 'Not sure yet',
  },
];

export const INSIGHTS: InsightItem[] = [
  {
    status: 'Coming soon',
    title: 'Why COD return rate is a profit problem, not a courier problem.',
    description:
      'Returns are rarely about the courier. They’re about confirmation, expectation, and who replies at night.',
  },
  {
    status: 'Coming soon',
    title: 'The 7 leaks in a Bangladesh beauty store.',
    description:
      'From the first click to the delivered order — the seven places money escapes, ranked by impact.',
  },
  {
    status: 'Coming soon',
    title: 'What we check in a 14 day ecommerce audit.',
    description:
      'The exact checklist we run through your store, ads, data and order flow before we recommend anything.',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'What budget do we need?',
    answer:
      'There’s no fixed minimum. We scope after the growth review and send a written quote before any work starts. The only fixed offer is the Delivered Order Pilot at 7,500 taka for qualified Bangladesh sellers.',
  },
  {
    question: 'Do you work with Facebook-only sellers?',
    answer:
      'Yes — that’s exactly who the Delivered Order System is built for. If you sell through Facebook and COD, we can run your order flow and cut the orders lost after the click.',
  },
  {
    question: 'Can you work with our existing team?',
    answer:
      'Yes. We fit around your team rather than replacing it. Use one service or all four — you choose what you need.',
  },
  {
    question: 'Who owns ad accounts and data?',
    answer:
      'You do. Everything is set up in your name — ad accounts, analytics, files, and access. We hand over everything we make.',
  },
  {
    question: 'What happens in the first 14 days?',
    answer:
      'We audit your store, ads, data and order flow, then rank every leak by money impact. You get a written plan with a quote — no obligation, no pitch deck.',
  },
  {
    question: 'How do we get started?',
    answer:
      'Fill in the form below or email partners@tzspixels.com. A senior partner replies within four business hours.',
  },
];

export const ORDER_RANGES: string[] = [
  'Under 50 orders / month',
  '50 – 200 orders / month',
  '200 – 1,000 orders / month',
  '1,000+ orders / month',
  'Prefer not to say',
];

export const SERVICE_OPTIONS: string[] = [
  'Ecommerce Growth',
  'Digital Marketing',
  'Content Production',
  'Software Development',
  'Delivered Order System (Facebook sellers)',
  'Not sure yet',
];
