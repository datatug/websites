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
