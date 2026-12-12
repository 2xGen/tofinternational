/**
 * Screenshot / illustration map for /methodology.
 * Drop assets into /public/screenshots/methodology/ then set `src`.
 */
const methodShot = (partial) => ({ folder: 'methodology', src: null, ...partial });

export const METHODOLOGY_SCREENSHOTS = {
  hero: methodShot({
    id: 'hero',
    filename: 'tof-methodology-hero.webp',
    alt: 'TOF development framework — individual player journeys within one structure',
    label: 'Player development framework',
  }),
  matrix: methodShot({
    id: 'matrix',
    filename: 'tof-matrix.webp',
    alt: 'The TOF Matrix connecting phases, levels and learning objectives',
    label: 'TOF Matrix',
  }),
  swirl: methodShot({
    id: 'swirl',
    filename: 'tof-swirl.webp',
    alt: 'Interactive TOF Swirl',
    label: 'Interactive Swirl',
  }),
  pathway: methodShot({
    id: 'pathway',
    filename: 'tof-development-pathway.webp',
    alt: 'Individual development pathway within the TOF framework',
    label: 'Development pathway',
  }),
  play: methodShot({
    id: 'play',
    filename: 'tof-learning-through-play.webp',
    alt: 'TOF coaching activities and purposeful games',
    label: 'Learning through play',
  }),
};

export const MISSING_METHODOLOGY_SCREENSHOTS = Object.values(METHODOLOGY_SCREENSHOTS).filter(
  (s) => !s.src,
);
