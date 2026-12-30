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
};

export const MISSING_FEDERATION_SCREENSHOTS = Object.values(FEDERATIONS_SCREENSHOTS).filter(
  (s) => !s.src,
);
