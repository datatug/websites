import { PRICING } from '@datatug/site-kit/pricing/data.mjs';

const SITE = 'https://datatug.app/';

type Plan = { id: string; name: string; monthly: number | null };

/**
 * Home-page graph: the organisation, the site, and the product.
 * Offers are only the prices the pricing page states: Free at €0 and Pro at €19 a month.
 */
export function homeStructuredData(locale: string) {
  const plans = PRICING.plans as Plan[];
  const free = plans.find((plan) => plan.id === 'free');
  const pro = plans.find((plan) => plan.id === 'pro');
  const offers = [
    ...(free && free.monthly === 0
      ? [{
          '@type': 'Offer',
          name: 'Free',
          price: '0',
          priceCurrency: 'EUR',
          description: 'Free for personal and public projects',
        }]
      : []),
    ...(pro && pro.monthly === 19
      ? [{
          '@type': 'Offer',
          name: 'Pro',
          price: '19',
          priceCurrency: 'EUR',
          description: 'Pro at EUR 19 per month',
        }]
      : []),
  ];
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'DataTug',
      url: SITE,
      logo: 'https://datatug.app/static/datatug-logo.png',
      sameAs: ['https://github.com/datatug/'],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'DataTug',
      url: SITE,
      inLanguage: locale,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'DataTug',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web, command-line interface',
      url: SITE,
      offers,
    },
  ];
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
