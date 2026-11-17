// Presentation examples from My Matches (332:3572). Product fixture policy is owned by CC-202.
export const libraryProviders = [
  {
    id: 'primrose', name: 'Primrose School of Canal Winchester', imageSrc: '/assets/providers/primrose.webp',
    location: 'Canal Winchester, OH', miles: 2.4, weeklyTuition: 275, score: 98, band: 'high',
  },
  {
    id: 'little-oaks', name: 'Little Oaks Childcare', imageSrc: '/assets/providers/little-oaks.webp',
    location: 'Logan, OH', miles: 1.8, weeklyTuition: 240, score: 77, band: 'high',
  },
  {
    id: 'ridge-mill', name: 'Ridge Mill KinderCare', imageSrc: '/assets/providers/ridge-mill.webp',
    location: 'Hilliard, OH', miles: 8.6, weeklyTuition: 310, score: 67, band: 'medium',
  },
  {
    id: 'kiwi', name: 'Kiwi’s Clubhouse', imageSrc: '/assets/providers/kiwi.webp',
    location: 'Mentor, OH', miles: 2.4, weeklyTuition: 250, score: 49, band: 'low',
  },
] as const
