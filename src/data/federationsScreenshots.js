/**
 * Screenshot map for /federations.
 * Drop horizontal desktop screenshots into /public/screenshots/federations/
 */
const fedShot = (partial) => ({ folder: 'federations', src: null, ...partial });

export const FEDERATIONS_SCREENSHOTS = {
  hero: fedShot({
    id: 'hero',
    filename: 'tof-federation-hero.webp',
    alt: 'TOF Federation white-label development environment',
    label: 'Federation environment',
  }),
  whiteLabelDashboard: fedShot({
    id: 'whiteLabelDashboard',
    filename: 'tof-white-label-dashboard.webp',
    alt: 'White-label federation dashboard',
    label: 'White-label dashboard',
  }),
  whiteLabelApp: fedShot({
    id: 'whiteLabelApp',
    filename: 'tof-white-label-app.webp',
    alt: 'White-label federation coaching app',
    label: 'White-label app',
  }),
  localisation: fedShot({
    id: 'localisation',
    filename: 'tof-localisation.webp',
    alt: 'Localised federation coaching platform',
    label: 'Localisation',
  }),
  analytics: fedShot({
    id: 'analytics',
    filename: 'tof-federation-analytics.webp',
    alt: 'Programme-wide federation development insights',
    label: 'National insights',
  }),
};

export const MISSING_FEDERATION_SCREENSHOTS = Object.values(FEDERATIONS_SCREENSHOTS).filter(
  (s) => !s.src,
);
