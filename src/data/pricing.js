/** Central commercial pricing — TOF Sports International */

export const START = {
  id: 'start',
  name: 'TOF Coach',
  audience: 'Individual coaches',
  priceUsd: 120,
  currency: 'USD',
  interval: 'year',
  priceLabel: '$120/year',
  priceDisplay: '$120',
  periodLabel: '/ year',
  equivalentMonthly: '$10/month',
  equivalentNote: 'Equivalent to $10/month, billed annually.',
  ctaLabel: 'Get started — $120/year',
  ctaShort: 'Get started',
  href: '/coaches',
  /** Shared commercial CTA target until Stripe Checkout is live */
  checkoutHref: '/contact?interest=start',
};

export const GROW = {
  id: 'grow',
  name: 'TOF Club',
  audience: 'Clubs & academies',
  priceLabel: 'Tailored to your organisation',
  ctaLabel: 'Request a demo',
  ctaShort: 'Request a demo',
  href: '/clubs',
  demoHref: '/clubs?demo=true',
};

export const CLUB_INCLUDES = [
  'Dedicated club dashboard.',
  'Coach and trainer management.',
  'Player and group management.',
  'Shared player development data.',
  'TOF Matrix and interactive Swirl.',
  'Coaching video library.',
  'Player, coach and club-level progress insights.',
  'Advanced analytics and reporting.',
  'Club branding within the app.',
  'Data exports.',
  'One-day session with Ruben Neyens.',
  'Implementation support and ongoing platform updates.',
];

export const LEAD = {
  id: 'lead',
  name: 'TOF Federation',
  audience: 'Federations & strategic partners',
  priceLabel: 'Custom licensing',
  ctaLabel: 'Discuss a strategic partnership',
  ctaShort: 'Discuss a partnership',
  href: '/federations',
  partnershipHref: '/federations?partnership=true',
};

export const PRODUCTS = { start: START, grow: GROW, lead: LEAD };

export const START_INCLUDES = [
  'TOF methodology and Matrix',
  'Personal coaching account',
  'English-language TOF app',
  'Coaching video library',
  'Interactive development objectives',
  'Player development tools available to individual coaches',
  'Continuous product updates',
];
