/**
 * Coaching video catalogue for /coaching-videos.
 * Free videos may include a public Vimeo ID. Premium entries must NOT include embed URLs.
 */

export const STAGE_COLORS = {
  red: { label: 'Tennis Red', short: 'Red', bg: 'bg-[#E34F55]', text: 'text-[#E34F55]', ring: 'ring-[#E34F55]' },
  orange: { label: 'Tennis Orange', short: 'Orange', bg: 'bg-[#F28C28]', text: 'text-[#F28C28]', ring: 'ring-[#F28C28]' },
  green: { label: 'Tennis Green', short: 'Green', bg: 'bg-[#43A66C]', text: 'text-[#43A66C]', ring: 'ring-[#43A66C]' },
};

export const TOF_APP_HREF = 'https://toftennis.nl';

export const COACHING_VIDEO_IMAGES = {
  hero: {
    filename: 'tof-video-library-hero.webp',
    src: null,
    alt: 'TOF coaching video library — youth tennis coaching',
    label: 'Coaching video library hero',
    basePath: 'images/coaching-videos',
    aspect: '16/10',
  },
  connectedObjective: {
    filename: 'tof-connected-learning-objective.webp',
    src: null,
    alt: 'Learning objective connected to an instructional video in the TOF app',
    label: 'Connected learning objective',
    basePath: 'images/coaching-videos',
    aspect: '16/10',
  },
  appLibrary: {
    filename: 'tof-app-video-library.webp',
    src: null,
    alt: 'TOF app coaching video library',
    label: 'TOF app video library',
    basePath: 'images/coaching-videos',
    aspect: '16/10',
  },
};

/** Free sample videos — publicly watchable on this website */
export const FREE_COACHING_VIDEOS = [
  {
    id: 'free-red-p1-l1',
    title: 'Red Tennis — Phase 1, Level 1',
    description:
      'Discover an example of a coaching activity from the first development phase of Red tennis.',
    sport: 'tennis',
    stage: 'red',
    phase: 1,
    level: 1,
    category: 'Sample coaching activity',
    access: 'free',
    vimeoId: '1241281813',
    thumbnail: {
      filename: 'tennis-red-phase-1-level-1.jpg',
      src: '/images/coaching-videos/tennis-red-phase-1-level-1.jpg',
      alt: 'Red tennis coaching video — Phase 1, Level 1',
    },
    order: 1,
  },
  {
    id: 'free-orange-p1-l1',
    title: 'Orange Tennis — Phase 1, Level 1',
    description:
      'Explore an example of purposeful coaching within the first development phase of Orange tennis.',
    sport: 'tennis',
    stage: 'orange',
    phase: 1,
    level: 1,
    category: 'Sample coaching activity',
    access: 'free',
    vimeoId: '1241330812',
    thumbnail: {
      filename: 'tennis-orange-phase-1-level-1.jpg',
      src: '/images/coaching-videos/tennis-orange-phase-1-level-1.jpg',
      alt: 'Orange tennis coaching video — Phase 1, Level 1',
    },
    order: 2,
  },
  {
    id: 'free-green-p1-l1',
    title: 'Green Tennis — Phase 1, Level 1',
    description:
      'Experience a coaching activity connected to the first development phase of Green tennis.',
    sport: 'tennis',
    stage: 'green',
    phase: 1,
    level: 1,
    category: 'Sample coaching activity',
    access: 'free',
    vimeoId: '1241445564',
    thumbnail: {
      filename: 'tennis-green-phase-1-level-1.jpg',
      src: '/images/coaching-videos/tennis-green-phase-1-level-1.jpg',
      alt: 'Green tennis coaching video — Phase 1, Level 1',
    },
    order: 3,
  },
];

/**
 * Premium library entries — Phase 1 Levels 2–3 only (no embed URLs).
 * Free samples cover Phase 1 Level 1 for each colour.
 */
export const PREMIUM_LIBRARY_PREVIEWS = [
  {
    id: 'prem-red-p1-l2',
    title: 'Red Tennis — Phase 1, Level 2',
    description:
      'The player finds balance when catching and throws overhand and underhand to targets at different distances.',
    sport: 'tennis',
    stage: 'red',
    phase: 1,
    level: 2,
    category: 'Tennis skills',
    duration: '02:13',
    access: 'premium',
    isCategoryPreview: false,
    thumbnail: {
      filename: 'tennis-red-phase-1-level-2.png',
      src: '/images/coaching-videos/tennis-red-phase-1-level-2.png',
      alt: 'Red tennis coaching video — Phase 1, Level 2 · Tennis skills',
    },
    order: 1,
  },
  {
    id: 'prem-red-p1-l3',
    title: 'Red Tennis — Phase 1, Level 3',
    description:
      'The player can roll harder and softer in a controlled way over different distances.',
    sport: 'tennis',
    stage: 'red',
    phase: 1,
    level: 3,
    category: 'Tennis skills',
    duration: '03:07',
    access: 'premium',
    isCategoryPreview: false,
    thumbnail: {
      filename: 'tennis-red-phase-1-level-3.png',
      src: '/images/coaching-videos/tennis-red-phase-1-level-3.png',
      alt: 'Red tennis coaching video — Phase 1, Level 3 · Tennis skills',
    },
    order: 2,
  },
  {
    id: 'prem-orange-p1-l2',
    title: 'Orange Tennis — Phase 1, Level 2',
    description: 'Control the ball at different heights using 2 rackets.',
    sport: 'tennis',
    stage: 'orange',
    phase: 1,
    level: 2,
    category: 'Tennis skills',
    duration: '01:34',
    access: 'premium',
    isCategoryPreview: false,
    thumbnail: {
      filename: 'tennis-orange-phase-1-level-2.png',
      src: '/images/coaching-videos/tennis-orange-phase-1-level-2.png',
      alt: 'Orange tennis coaching video — Phase 1, Level 2 · Tennis skills',
    },
    order: 3,
  },
  {
    id: 'prem-orange-p1-l3',
    title: 'Orange Tennis — Phase 1, Level 3',
    description: 'Players learn to adjust their movement rhythm.',
    sport: 'tennis',
    stage: 'orange',
    phase: 1,
    level: 3,
    category: 'Tennis skills',
    duration: '01:38',
    access: 'premium',
    isCategoryPreview: false,
    thumbnail: {
      filename: 'tennis-orange-phase-1-level-3.png',
      src: '/images/coaching-videos/tennis-orange-phase-1-level-3.png',
      alt: 'Orange tennis coaching video — Phase 1, Level 3 · Tennis skills',
    },
    order: 4,
  },
  {
    id: 'prem-green-p1-l2',
    title: 'Green Tennis — Phase 1, Level 2',
    description:
      'The player can rotate the body across the midline and block and/or throw an object on both sides.',
    sport: 'tennis',
    stage: 'green',
    phase: 1,
    level: 2,
    category: 'Tennis skills',
    duration: '01:01',
    access: 'premium',
    isCategoryPreview: false,
    thumbnail: {
      filename: 'tennis-green-phase-1-level-2.png',
      src: '/images/coaching-videos/tennis-green-phase-1-level-2.png',
      alt: 'Green tennis coaching video — Phase 1, Level 2 · Tennis skills',
    },
    order: 5,
  },
  {
    id: 'prem-green-p1-l3',
    title: 'Green Tennis — Phase 1, Level 3',
    description: 'The player can perform several actions simultaneously with control.',
    sport: 'tennis',
    stage: 'green',
    phase: 1,
    level: 3,
    category: 'Tennis skills',
    duration: '03:14',
    access: 'premium',
    isCategoryPreview: false,
    thumbnail: {
      filename: 'tennis-green-phase-1-level-3.png',
      src: '/images/coaching-videos/tennis-green-phase-1-level-3.png',
      alt: 'Green tennis coaching video — Phase 1, Level 3 · Tennis skills',
    },
    order: 6,
  },
];

export const vimeoEmbedUrl = (vimeoId) =>
  vimeoId ? `https://player.vimeo.com/video/${vimeoId}` : null;

export const vimeoWatchUrl = (vimeoId) =>
  vimeoId ? `https://vimeo.com/${vimeoId}` : null;
