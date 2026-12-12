/**
 * Photography / illustration map for /about.
 * Drop assets into /public/images/about/ then set `src`.
 */
const aboutImg = (partial) => ({ folder: 'about', basePath: 'images/about', src: null, ...partial });

export const ABOUT_IMAGES = {
  hero: aboutImg({
    id: 'hero',
    filename: 'tof-youth-development.webp',
    alt: 'Young players enjoying a coaching session',
    label: 'Youth development — young players on court',
    aspect: '16/10',
  }),
  story: aboutImg({
    id: 'story',
    filename: 'tof-our-story.webp',
    alt: 'The origins of TOF Sports',
    label: 'The origins of TOF Sports',
    aspect: '4/3',
  }),
  play: aboutImg({
    id: 'play',
    filename: 'tof-play.jpg',
    src: '/images/about/tof-play.jpg',
    alt: 'Young players exploring TOF coaching boards on court',
    label: 'Play — engaging on-court activities',
    aspect: '4/3',
  }),
  learn: aboutImg({
    id: 'learn',
    filename: 'tof-learn.jpg',
    src: '/images/about/tof-learn.jpg',
    alt: 'Coach and players working with the TOF development board',
    label: 'Learn — purposeful coaching and skill development',
    aspect: '4/3',
  }),
  earn: aboutImg({
    id: 'earn',
    filename: 'tof-earn.jpg',
    src: '/images/about/tof-earn.jpg',
    alt: 'Young player recording progress on the TOF Score board',
    label: 'Earn — TOF Score and recognition',
    aspect: '4/3',
  }),
  team: aboutImg({
    id: 'team',
    filename: 'tof-team.webp',
    alt: 'The people behind TOF Sports',
    label: 'The people behind TOF Sports',
    aspect: '16/10',
  }),
  ruben: aboutImg({
    id: 'ruben',
    filename: 'ruben-neyens.webp',
    // Approved portrait already available
    src: '/portraits/ruben-neyens.png',
    alt: 'Ruben Neyens, TOF Sports Ambassador',
    label: 'Ruben Neyens',
    aspect: '1/1',
  }),
  vision: aboutImg({
    id: 'vision',
    filename: 'tof-international-vision.webp',
    alt: 'The international vision of TOF Sports',
    label: 'The international vision of TOF Sports',
    aspect: '16/10',
  }),
};

/**
 * Team member cards — enable once approved portraits and bios are supplied.
 * Expected shape: { name, role, bio, portraitSrc?, linkedIn? }
 */
export const ABOUT_TEAM_MEMBERS = [];

export const MISSING_ABOUT_IMAGES = Object.values(ABOUT_IMAGES).filter((s) => !s.src);
