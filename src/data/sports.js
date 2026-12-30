/**
 * Public sport catalogue.
 * Only published sports appear on the commercial site.
 * Padel and wheelchair tennis stay unpublished until those programmes launch.
 */

export const SPORTS = [
  {
    id: 'tennis',
    label: 'Tennis',
    published: true,
    stages: [
      {
        id: 'red',
        label: 'Tennis Red',
        text: 'Playful first steps, coordination and fundamental tennis skills for young players.',
      },
      {
        id: 'orange',
        label: 'Tennis Orange',
        text: 'Rally skills, movement and growing confidence in junior tennis game situations.',
      },
      {
        id: 'green',
        label: 'Tennis Green',
        text: 'More advanced tennis skills, tactics and progression towards full-court play.',
      },
    ],
  },
  {
    id: 'padel',
    label: 'Padel',
    published: false,
    stages: [],
  },
  {
    id: 'wheelchair-tennis',
    label: 'Wheelchair tennis',
    published: false,
    stages: [],
  },
];

export const PUBLISHED_SPORTS = SPORTS.filter((sport) => sport.published);

export const TENNIS = SPORTS.find((sport) => sport.id === 'tennis');
