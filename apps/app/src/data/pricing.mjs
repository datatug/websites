// The plans and prices the home page's pricing summary names (the kit's PricingSummary).
//
// There is ONE source for them: datatug.io's pricing configuration, which datatug.ai's home page reads the same way
// (apps/ai/src/components/HomePage.astro). It is re-exported, not copied, so a price change cannot leave this page behind.
// When the pricing page moves to datatug.app (a later step of docs/…/datatug-domain-roles), the file moves with it and this re-export goes.
export { PRICING } from '../../../io/src/data/pricing.mjs';
