/**
 * Central screenshot map for /coaches.
 * Drop horizontal desktop screenshots into /public/screenshots/coaches/
 * then set `src` to the public path. Leave `src: null` to show a placeholder.
 */
export const COACHES_SCREENSHOTS = {
  hero: {
    id: 'hero',
    src: '/screenshots/coaches/tof-swirl.png',
    filename: 'tof-swirl.png',
    width: 1024,
    height: 442,
    alt: 'Interactive TOF Swirl in the coaching platform',
    label: 'Interactive Swirl',
  },
  matrix: {
    id: 'matrix',
    src: null,
    filename: 'tof-matrix.webp',
    alt: 'TOF Matrix development framework',
    label: 'TOF Matrix',
  },
  swirl: {
    id: 'swirl',
    src: '/screenshots/coaches/tof-swirl.png',
    filename: 'tof-swirl.png',
    width: 1024,
    height: 442,
    alt: 'Interactive TOF Swirl in the coaching platform',
    label: 'Interactive Swirl',
  },
  listView: {
    id: 'listView',
    src: '/screenshots/coaches/tof-list-view.png',
    filename: 'tof-list-view.png',
    width: 1024,
    height: 445,
    alt: 'Structured list view of learning objectives',
    label: 'Structured list view',
  },
  developmentPhases: {
    id: 'developmentPhases',
    src: null,
    filename: 'tof-development-phases.webp',
    alt: 'Development phases and skill levels',
    label: 'Development phases',
  },
  learningObjective: {
    id: 'learningObjective',
    src: null,
    filename: 'tof-learning-objective.webp',
    alt: 'Individual learning objective detail',
    label: 'Learning objective',
  },
  videoLibrary: {
    id: 'videoLibrary',
    src: '/screenshots/coaches/tof-video-library.png',
    filename: 'tof-video-library.png',
    width: 1024,
    height: 444,
    alt: 'TOF coaching video library',
    label: 'Video library',
  },
  coachingVideo: {
    id: 'coachingVideo',
    src: null,
    filename: 'tof-coaching-video.webp',
    alt: 'Instructional video connected to a learning objective',
    label: 'Coaching video',
  },
  playerDevelopment: {
    id: 'playerDevelopment',
    src: '/screenshots/coaches/tof-player-development.png',
    filename: 'tof-player-development.png',
    width: 1024,
    height: 438,
    alt: 'Individual player development overview',
    label: 'Player development',
  },
  masteredLevels: {
    id: 'masteredLevels',
    src: null,
    filename: 'tof-mastered-levels.webp',
    alt: 'Mastered levels and progress tracking',
    label: 'Mastered levels',
  },
  playerAdvice: {
    id: 'playerAdvice',
    src: null,
    filename: 'tof-player-advice.webp',
    alt: 'Player development guidance',
    label: 'Player advice',
  },
  dashboard: {
    id: 'dashboard',
    src: null,
    filename: 'tof-dashboard.webp',
    alt: 'Personal TOF coaching environment',
    label: 'Coaching dashboard',
  },
};

export const MISSING_SCREENSHOTS = Object.values(COACHES_SCREENSHOTS).filter((s) => !s.src);
