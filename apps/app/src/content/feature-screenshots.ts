import type { FeatureSlug } from './features';

export interface FeatureScreenshot {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

/** Real, focused captures of the public demo. Captions identify the capability actually shown. */
export const featureScreenshots: Partial<Record<FeatureSlug, FeatureScreenshot>> = {
  'find-your-data': {
    src: '/static/features/declared-relationship.jpg',
    width: 349,
    height: 222,
    alt: 'Declared relationship Invoice.CustomerId to Customer.CustomerId, cardinality many invoices to one customer, and provenance chinook.refs.json.',
    caption: 'Live demo capture · The declared customer-to-invoice relationship, its cardinality, and the metadata it comes from.',
  },
  'follow-related-records': {
    src: '/static/features/customer-invoices.jpg',
    width: 413,
    height: 615,
    alt: 'Executed Chinook query showing seven invoices for Customer ID 1, with InvoiceId and CustomerId columns and invoice lookup links.',
    caption: 'Live demo capture · Seven invoices for Customer ID 1 in the pinned Chinook snapshot, captured 12 October 2026.',
  },
  'work-across-sources': {
    src: '/static/features/project-sources.jpg',
    width: 740,
    height: 395,
    alt: 'Demo project connection definitions for Chinook SQLite, PostgreSQL with its endpoint pending, and inGitDB requiring a local checkout.',
    caption: 'Live demo capture · Project source definitions; not a cross-source query result. The PostgreSQL endpoint is pending and inGitDB queries require a local checkout.',
  },
  'preserve-data-knowledge': {
    src: '/static/features/shared-query-folders.jpg',
    width: 901,
    height: 525,
    alt: 'Shared query library in the public demo project, with folders including customers, demodb, invoices, and sales.',
    caption: 'Live demo capture · Shared query folders available to browse today; not an automated shared knowledge loop.',
  },
};
