import { PRICING } from '@datatug/site-kit/pricing/data.mjs';
import { deployedProCheckoutUrl } from '@datatug/site-kit/pricing/checkout-handoff.mjs';

const SITE = 'https://datatug.app/';
const ORGANIZATION_ID = `${SITE}#organization`;

type Plan = { id: string; name: string; monthly: number | null };

/** Author and publisher on articles: Sneat Co. The home graph links the same organisation by @id. */
export const articlePublisher = {
  '@type': 'Organization' as const,
  name: 'Sneat Co.',
  url: SITE,
};

const organization = {
  '@type': 'Organization' as const,
  '@id': ORGANIZATION_ID,
  name: 'Sneat Co.',
  url: SITE,
  logo: 'https://datatug.app/static/datatug-logo.png',
  sameAs: ['https://github.com/datatug/'],
};

const organizationRef = { '@id': ORGANIZATION_ID };

/**
 * A priced offer. Business is never included: the pricing page marks it Coming soon.
 * Pro is included only when the live checkout arm is on (the same switch as Pro's Subscribe link).
 * The ?checkout=test rail is not a live offer.
 */
function softwareOffers() {
  const plans = PRICING.plans as Plan[];
  const free = plans.find((plan) => plan.id === 'free');
  const pro = plans.find((plan) => plan.id === 'pro');
  const proLive = deployedProCheckoutUrl(import.meta.env as unknown as Record<string, unknown>, 'monthly') !== null;
  return [
    ...(free && free.monthly === 0
      ? [{
          '@type': 'Offer',
          name: 'Free',
          price: '0',
          priceCurrency: 'EUR',
          description: 'Free for personal and public projects',
        }]
      : []),
    ...(proLive && pro && typeof pro.monthly === 'number' && pro.monthly > 0
      ? [{
          '@type': 'Offer',
          name: 'Pro',
          price: String(pro.monthly),
          priceCurrency: 'EUR',
          description: `Pro at EUR ${pro.monthly} per month`,
        }]
      : []),
  ];
}

/**
 * Home-page graph: Sneat Co., the DataTug site, and the product.
 * Offers are only plans a visitor can take on the pricing page: Free at €0, and Pro at its published monthly price when live checkout is on.
 */
export function homeStructuredData(locale: string) {
  return [
    {
      '@context': 'https://schema.org',
      ...organization,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'DataTug',
      url: SITE,
      inLanguage: locale,
      publisher: organizationRef,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'DataTug',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web, command-line interface',
      url: SITE,
      creator: organizationRef,
      publisher: organizationRef,
      offers: softwareOffers(),
    },
  ];
}

/** FAQPage JSON-LD for questions already rendered on the page. `q` is the visible question; `a` is the visible answer text. */
export function faqPageStructuredData(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

export function breadcrumbStructuredData(items: { name: string; item: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: crumb.item,
    })),
  };
}

/** ISO 8601 duration of a length in seconds (61 → PT1M1S, 240 → PT4M0S: the seconds are always written). */
export function isoDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return 'PT' + (m ? `${m}M` : '') + `${s}S`;
}

/** A YYYY-MM-DD date as the full ISO 8601 datetime Google's video rich results require (midnight UTC); anything else is passed through. */
function isoDateTime(date: string): string {
  return /^\d{4}-\d{2}-\d{2}$/.test(date) ? `${date}T00:00:00+00:00` : date;
}

/** One VideoObject per film on the videos page; uploadDate is the page's date unless the film gives its own. The thumbnail is an absolute address; the player is the privacy-enhanced embed. */
export function videoStructuredData(videos: { id: string; title: string; description: string; seconds: number; poster: string; uploaded?: string }[], uploadDate: string, inLanguage?: string) {
  return videos.map((video) => ({
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: video.title,
    description: video.description,
    thumbnailUrl: new URL(video.poster, SITE).href,
    uploadDate: isoDateTime(video.uploaded ?? uploadDate),
    ...(inLanguage ? { inLanguage } : {}),
    duration: isoDuration(video.seconds),
    embedUrl: `https://www.youtube-nocookie.com/embed/${video.id}`,
    contentUrl: `https://youtu.be/${video.id}`,
  }));
}
