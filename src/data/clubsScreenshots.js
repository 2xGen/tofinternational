/**
 * Screenshot map for /clubs.
 * Drop horizontal desktop screenshots into /public/screenshots/clubs/
 * then set `src` to the public path.
 */
const clubShot = (partial) => ({ folder: 'clubs', src: null, ...partial });

export const CLUBS_SCREENSHOTS = {
  hero: clubShot({
    id: 'hero',
    src: '/screenshots/clubs/tof-club-hero.png',
    filename: 'tof-club-hero.png',
    width: 1024,
    height: 443,
    alt: 'TOF Club dashboard overview',
    label: 'Club dashboard',
  }),
  dashboard: clubShot({
    id: 'dashboard',
    src: '/screenshots/clubs/tof-club-dashboard.png',
    filename: 'tof-club-dashboard.png',
    width: 1024,
    height: 445,
    alt: 'TOF Club organisation dashboard',
    label: 'Organisation dashboard',
  }),
  sharedPlayerData: clubShot({
    id: 'sharedPlayerData',
    src: '/screenshots/clubs/tof-shared-player-data.png',
    filename: 'tof-shared-player-data.png',
    width: 1024,
    height: 445,
    alt: 'Shared player development data across coaches',
    label: 'Shared player data',
  }),
  playerAnalytics: clubShot({
    id: 'playerAnalytics',
    src: '/screenshots/clubs/tof-player-analytics.png',
    filename: 'tof-player-analytics.png',
    width: 1024,
    height: 438,
    alt: 'Player-level development insights',
    label: 'Player insights',
  }),
  coachAnalytics: clubShot({
    id: 'coachAnalytics',
    src: '/screenshots/clubs/tof-coach-analytics.png',
    filename: 'tof-coach-analytics.png',
    width: 1024,
    height: 450,
    alt: 'Coach-level development insights',
    label: 'Coach insights',
  }),
  clubAnalytics: clubShot({
    id: 'clubAnalytics',
    src: '/screenshots/clubs/tof-club-analytics.png',
    filename: 'tof-club-analytics.png',
    width: 1024,
    height: 442,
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
