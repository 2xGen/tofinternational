/**
 * Screenshot map for /clubs.
 * Drop horizontal desktop screenshots into /public/screenshots/clubs/
 * then set `src` to the public path.
 */
const clubShot = (partial) => ({ folder: 'clubs', src: null, ...partial });

export const CLUBS_SCREENSHOTS = {
  hero: clubShot({
    id: 'hero',
    filename: 'tof-club-hero.webp',
    alt: 'TOF Club dashboard overview',
    label: 'Club dashboard',
  }),
  dashboard: clubShot({
    id: 'dashboard',
    filename: 'tof-club-dashboard.webp',
    alt: 'TOF Club organisation dashboard',
    label: 'Organisation dashboard',
  }),
  sharedPlayerData: clubShot({
    id: 'sharedPlayerData',
    filename: 'tof-shared-player-data.webp',
    alt: 'Shared player development data across coaches',
    label: 'Shared player data',
  }),
  playerAnalytics: clubShot({
    id: 'playerAnalytics',
    filename: 'tof-player-analytics.webp',
    alt: 'Player-level development insights',
    label: 'Player insights',
  }),
  coachAnalytics: clubShot({
    id: 'coachAnalytics',
    filename: 'tof-coach-analytics.webp',
    alt: 'Coach-level development insights',
    label: 'Coach insights',
  }),
  clubAnalytics: clubShot({
    id: 'clubAnalytics',
    filename: 'tof-club-analytics.webp',
    alt: 'Club-level development analytics',
    label: 'Club insights',
  }),
  coachManagement: clubShot({
    id: 'coachManagement',
    filename: 'tof-coach-management.webp',
    alt: 'Coach and trainer management',
    label: 'Coach management',
  }),
  playerManagement: clubShot({
    id: 'playerManagement',
    filename: 'tof-player-management.webp',
    alt: 'Player management',
    label: 'Player management',
  }),
  groupManagement: clubShot({
    id: 'groupManagement',
    filename: 'tof-group-management.webp',
    alt: 'Training group management',
    label: 'Group management',
  }),
};

export const MISSING_CLUB_SCREENSHOTS = Object.values(CLUBS_SCREENSHOTS).filter((s) => !s.src);
