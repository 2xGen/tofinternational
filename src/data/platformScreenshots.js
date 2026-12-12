/**
 * Screenshot map for /platform.
 * Drop horizontal desktop screenshots into /public/screenshots/platform/
 * then set `src` to the public path. Leave `src: null` for development placeholders.
 */
const platformShot = (partial) => ({ folder: 'platform', src: null, ...partial });

export const PLATFORM_SCREENSHOTS = {
  hero: platformShot({
    id: 'hero',
    filename: 'tof-platform-hero.webp',
    alt: 'TOF Sports platform dashboard overview',
    label: 'TOF Platform — Dashboard overview',
  }),
  swirl: platformShot({
    id: 'swirl',
    filename: 'tof-swirl.webp',
    alt: 'Interactive TOF Swirl',
    label: 'Interactive TOF Swirl',
  }),
  listView: platformShot({
    id: 'listView',
    filename: 'tof-list-view.webp',
    alt: 'Structured development list view',
    label: 'Structured development list view',
  }),
  videoLibrary: platformShot({
    id: 'videoLibrary',
    filename: 'tof-video-library.webp',
    alt: 'TOF coaching video library',
    label: 'Coaching video library',
  }),
  coachingVideo: platformShot({
    id: 'coachingVideo',
    filename: 'tof-coaching-video.webp',
    alt: 'Instructional video connected to a learning objective',
    label: 'Instructional video and connected learning objective',
  }),
  playerDevelopment: platformShot({
    id: 'playerDevelopment',
    filename: 'tof-player-development.webp',
    alt: 'Individual player development overview',
    label: 'Player development',
  }),
  masteredLevels: platformShot({
    id: 'masteredLevels',
    filename: 'tof-mastered-levels.webp',
    alt: 'Mastered levels and progress tracking',
    label: 'Mastered levels',
  }),
  playerAdvice: platformShot({
    id: 'playerAdvice',
    filename: 'tof-player-advice.webp',
    alt: 'Player advice and development requirements',
    label: 'Player advice',
  }),
  dashboard: platformShot({
    id: 'dashboard',
    filename: 'tof-dashboard.webp',
    alt: 'TOF dashboard overview',
    label: 'Dashboard overview',
  }),
  developmentAnalytics: platformShot({
    id: 'developmentAnalytics',
    filename: 'tof-development-analytics.webp',
    alt: 'Development analytics',
    label: 'Development analytics',
  }),
  recentProgress: platformShot({
    id: 'recentProgress',
    filename: 'tof-recent-progress.webp',
    alt: 'Recent development progress',
    label: 'Recent progress',
  }),
  playerManagement: platformShot({
    id: 'playerManagement',
    filename: 'tof-player-management.webp',
    alt: 'Player management',
    label: 'Players',
  }),
  coachManagement: platformShot({
    id: 'coachManagement',
    filename: 'tof-coach-management.webp',
    alt: 'Coach management',
    label: 'Coaches',
  }),
  groupManagement: platformShot({
    id: 'groupManagement',
    filename: 'tof-group-management.webp',
    alt: 'Group management',
    label: 'Groups',
  }),
  clubManagement: platformShot({
    id: 'clubManagement',
    filename: 'tof-club-management.webp',
    alt: 'Club management',
    label: 'Clubs',
  }),
  whiteLabel: platformShot({
    id: 'whiteLabel',
    filename: 'tof-white-label.webp',
    alt: 'Customised white-label federation environment',
    label: 'Customised white-label federation environment',
  }),
};

export const MISSING_PLATFORM_SCREENSHOTS = Object.values(PLATFORM_SCREENSHOTS).filter(
  (s) => !s.src,
);
