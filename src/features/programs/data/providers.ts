import type { Provider } from '../model/provider'
import type { DaycareCardData } from '../components/results/DaycareCard'
import type { ProviderProfileData } from '../components/profile/ProviderProfileLayout'
import type { ComparisonProvider } from '../components/comparison/comparison-types'
import type { TrackingCardData } from '../components/tracking/tracking-board-types'
import type { WeeklyHours } from '../components/profile/DaycareHours'

const standardWeek: WeeklyHours = [
  { day: 'Monday', hours: '6:30 AM–6:00 PM' },
  { day: 'Tuesday', hours: '6:30 AM–6:00 PM' },
  { day: 'Wednesday', hours: '6:30 AM–6:00 PM' },
  { day: 'Thursday', hours: '6:30 AM–6:00 PM' },
  { day: 'Friday', hours: '6:30 AM–6:00 PM' },
  { day: 'Saturday', hours: 'Closed' },
  { day: 'Sunday', hours: 'Closed' },
]

export const providers: readonly Provider[] = [
  {
    id: 'primrose',
    name: 'Primrose School of Canal Winchester',
    shortName: 'Primrose School',
    imageSrc: '/assets/providers/primrose.webp',
    imageAlt: 'Illustrative classroom for Primrose School of Canal Winchester',
    location: 'Canal Winchester, OH',
    miles: 2.4,
    about:
      'Primrose School of Canal Winchester is an accredited daycare located in the Canal Winchester area that offers infant, toddler, preschool, pre-kindergarten and after school programs. For over 40 years Primrose preschools has been a trusted household name and a nationally recognized daycare provider committed to forging a path that leads to a brighter future for all children.',
    contact: {
      address: '6485 Winchester Blvd, Canal Winchester, OH 43110',
      phone: '(614) 834-8888',
      email: 'admissions@primrosecanalwinchester.com',
      website: 'https://www.primroseschools.com/schools/canal-winchester',
    },
    careType: 'Childcare center',
    ageRange: '6 weeks–5 years',
    weeklyTuition: 275,
    tuitionDisplay: '$275 / week',
    tuitionContext: 'Full-time toddler',
    tuitionSource: 'Reported by provider, November 2026',
    availability: '1 spot opening next month',
    reportDate: 'November 2026',
    score: 98,
    band: 'high',
    todayHours: '6:30 AM–6:00 PM',
    week: standardWeek,
    openings: '1 spot opening next month',
    schedule: 'Full-time / Part-time',
    licenseBegin: 'June 13, 2011',
    licenseExpiration: 'Continuous',
    licensingSummary: 'State Licensed • Zero violations',
    rating: 4.9,
    reviewCount: 42,
    reviews: [
      {
        id: 'primrose-review-1',
        rating: 5,
        reviewer: 'Emma R.',
        date: 'Mar 13, 2024',
        dateTime: '2024-03-13',
        body: 'Our family has had a wonderful experience at Primrose School of Canal Winchester. From the very beginning, the teachers and staff have created a welcoming, nurturing, and safe environment where our child has been able to learn, grow, and thrive.\nThe dedication, patience, and genuine care shown by the teachers are truly remarkable. They take the time to get to know each child individually and make learning both engaging and fun. We have seen tremendous growth not only academically, but also socially and emotionally.',
        preview: 'Our family has had a wonderful experience at Primrose School of Canal Winchester.',
      },
      {
        id: 'primrose-review-2',
        rating: 5,
        reviewer: 'David L.',
        date: 'Jan 22, 2024',
        dateTime: '2024-01-22',
        body: 'The structured curriculum and caring teachers gave our toddler so much confidence. Communication through the daily reports has been seamless.',
        preview: 'The structured curriculum and caring teachers gave our toddler so much confidence.',
      },
    ],
    comparisonDetails: {
      match: '98% match • Best fit',
      availability: '1 spot opening next month',
      tuition: '$275 / week (Toddler, full-time)',
      ages: '6 weeks - 5 years',
      hours: 'Mon-Fri • 6:30 AM - 6:00 PM',
      facility: 'Accredited Childcare Center',
      license: 'State Licensed • Zero violations',
      rating: '★ 4.9 / 5 rating (42 parent reviews)',
    },
  },
  {
    id: 'little-oaks',
    name: 'Little Oaks Childcare',
    shortName: 'Little Oaks',
    imageSrc: '/assets/providers/little-oaks.webp',
    imageAlt: 'Illustrative classroom for Little Oaks Childcare',
    location: 'Logan, OH',
    miles: 1.8,
    about:
      'Little Oaks Childcare provides a warm, home-like environment with personalized attention and small group learning. Our play-based developmental curriculum fosters curiosity, independence, and social skills in early childhood.',
    contact: {
      address: '142 S Mulberry St, Logan, OH 43138',
      phone: '(740) 385-4200',
      email: 'hello@littleoakschildcare.org',
      website: 'https://www.littleoakschildcare.org',
    },
    careType: 'In-home daycare',
    ageRange: '8 weeks–5 years',
    weeklyTuition: 240,
    tuitionDisplay: '$240 / week',
    tuitionContext: 'Full-time toddler',
    tuitionSource: 'Reported by provider, August 2026',
    availability: 'Available now',
    reportDate: 'August 2026',
    score: 77,
    band: 'high',
    todayHours: '7:00 AM–5:30 PM',
    week: [
      { day: 'Monday', hours: '7:00 AM–5:30 PM' },
      { day: 'Tuesday', hours: '7:00 AM–5:30 PM' },
      { day: 'Wednesday', hours: '7:00 AM–5:30 PM' },
      { day: 'Thursday', hours: '7:00 AM–5:30 PM' },
      { day: 'Friday', hours: '7:00 AM–5:30 PM' },
      { day: 'Saturday', hours: 'Closed' },
      { day: 'Sunday', hours: 'Closed' },
    ],
    openings: 'Spots available',
    schedule: 'Full-time',
    licenseBegin: 'September 1, 2017',
    licenseExpiration: 'Continuous',
    licensingSummary: 'State Licensed • Zero violations',
    rating: 4.6,
    reviewCount: 12,
    reviews: [
      {
        id: 'little-oaks-review-1',
        rating: 5,
        reviewer: 'Marcus T.',
        date: 'Feb 10, 2024',
        dateTime: '2024-02-10',
        body: 'Finding Little Oaks was such a blessing. The low caregiver-to-child ratio ensures our infant gets attentive, loving care every single day.',
        preview: 'Finding Little Oaks was such a blessing.',
      },
    ],
    comparisonDetails: {
      match: '77% match • Good fit',
      availability: 'Available now',
      tuition: '$240 / week (Toddler, full-time)',
      ages: '8 weeks - 5 years',
      hours: 'Mon-Fri • 7:00 AM - 5:30 PM',
      facility: 'Licensed Home Daycare',
      license: 'State Licensed • Zero violations',
      rating: '★ 4.6 / 5 rating (12 parent reviews)',
    },
  },
  {
    id: 'ridge-mill',
    name: 'Ridge Mill KinderCare',
    shortName: 'Ridge Mill',
    imageSrc: '/assets/providers/ridge-mill.webp',
    imageAlt: 'Illustrative classroom for Ridge Mill KinderCare',
    location: 'Hilliard, OH',
    miles: 8.6,
    about:
      'Ridge Mill KinderCare is focused on early childhood education and kindergarten readiness. With modern facilities, STEM-infused activities, and comprehensive safety standards, our teachers inspire confidence in young learners.',
    contact: {
      address: '4620 Cemetery Rd, Hilliard, OH 43026',
      phone: '(614) 876-0200',
      email: 'info@ridgemillkindercare.com',
      website: 'https://www.kindercare.com/ridgemill',
    },
    careType: 'Childcare center',
    ageRange: '12 weeks–6 years',
    weeklyTuition: 310,
    tuitionDisplay: '$310 / week',
    tuitionContext: 'Full-time toddler, meals included',
    tuitionSource: 'Reported by provider, October 2026',
    availability: '3-month waitlist',
    reportDate: 'October 2026',
    score: 67,
    band: 'medium',
    todayHours: '6:00 AM–5:30 PM',
    week: [
      { day: 'Monday', hours: '6:00 AM–5:30 PM' },
      { day: 'Tuesday', hours: '6:00 AM–5:30 PM' },
      { day: 'Wednesday', hours: '6:00 AM–5:30 PM' },
      { day: 'Thursday', hours: '6:00 AM–5:30 PM' },
      { day: 'Friday', hours: '6:00 AM–5:30 PM' },
      { day: 'Saturday', hours: 'Closed' },
      { day: 'Sunday', hours: 'Closed' },
    ],
    openings: '~3 month wait',
    schedule: 'Full-time / Part-time',
    licenseBegin: 'April 14, 2014',
    licenseExpiration: 'Continuous',
    licensingSummary: 'State Licensed • 1 resolved note',
    rating: 4.8,
    reviewCount: 35,
    reviews: [
      {
        id: 'ridge-mill-review-1',
        rating: 5,
        reviewer: 'Rachel K.',
        date: 'Apr 5, 2024',
        dateTime: '2024-04-05',
        body: 'The teachers are wonderful and the facility is always clean and bright. Our son loved the outdoor play area and science corner.',
        preview: 'The teachers are wonderful and the facility is always clean and bright.',
      },
    ],
    comparisonDetails: {
      match: '67% match • Partial fit',
      availability: '3-month waitlist',
      tuition: '$310 / week (Toddler, full-time, meals included)',
      ages: '12 weeks - 6 years',
      hours: 'Mon-Fri • 6:00 AM - 5:30 PM',
      facility: 'Montessori Daycare Center',
      license: 'State Licensed • 1 resolved note',
      rating: '★ 4.8 / 5 rating (35 parent reviews)',
    },
  },
  {
    id: 'kiwi',
    name: 'Kiwi’s Clubhouse',
    shortName: 'Kiwi’s Clubhouse',
    imageSrc: '/assets/providers/kiwi.webp',
    imageAlt: 'Illustrative classroom for Kiwi’s Clubhouse',
    location: 'Mentor, OH',
    miles: 2.4,
    about:
      'Kiwi’s Clubhouse is an active community learning center designed to nurture creativity and social growth. We provide flexible schedules and engaging arts, music, and motor-skills activities for infants through elementary age.',
    contact: {
      address: '7685 Tyler Blvd, Mentor, OH 44060',
      phone: '(440) 255-7788',
      email: 'contact@kiwisclubhouse.com',
      website: 'https://www.kiwisclubhouse.com',
    },
    careType: 'Childcare center',
    ageRange: 'Newborn–12 years',
    weeklyTuition: 250,
    tuitionDisplay: '$250 / week',
    tuitionContext: 'Full-time toddler',
    tuitionSource: 'Reported by parents, September 2026',
    availability: 'Availability unknown',
    reportDate: 'September 2026',
    score: 49,
    band: 'low',
    todayHours: '6:30 AM–6:00 PM',
    week: standardWeek,
    openings: 'Inquire for current openings',
    schedule: 'Flexible / Drop-in / Full-time',
    licenseBegin: 'June 13, 2011',
    licenseExpiration: 'Continuous',
    licensingSummary: 'State Licensed',
    rating: 3.8,
    reviewCount: 18,
    reviews: [
      {
        id: 'kiwi-review-1',
        rating: 5,
        reviewer: 'Brian S.',
        date: 'May 18, 2024',
        dateTime: '2024-05-18',
        body: 'The staff are attentive and friendly. Great drop-in options when our primary care was unavailable.',
        preview: 'The staff are attentive and friendly.',
      },
    ],
    comparisonDetails: {
      match: '49% match',
      availability: '~3 month wait',
      tuition: '$275 / week · Full-time toddler',
      ages: 'newborn-12yrs',
      hours: 'Mon–Fri • 6:30 AM–6 PM',
      facility: 'Daycare',
      license: 'License began June 13, 2011 • Continuous',
      rating: '★ 5 / 5 in the sample parent review',
    },
  },
]

export function getProviderById(id: string): Provider | undefined {
  return providers.find((p) => p.id === id)
}

export function getAllProviders(): readonly Provider[] {
  return providers
}

export function getMatchedProviders(): readonly Provider[] {
  return providers
}

export function toDaycareCardData(
  provider: Provider,
  overrides?: Partial<DaycareCardData>
): DaycareCardData {
  return {
    id: provider.id,
    name: provider.name,
    imageSrc: provider.imageSrc,
    location: provider.location,
    miles: provider.miles,
    careType: provider.careType,
    ageRange: provider.ageRange,
    weeklyTuition: provider.weeklyTuition,
    tuitionContext: provider.tuitionContext,
    reportDate: provider.reportDate,
    availability: provider.availability,
    score: provider.score,
    band: provider.band,
    ...overrides,
  }
}

export function toProviderProfileData(provider: Provider): ProviderProfileData {
  return {
    id: provider.id,
    name: provider.name,
    imageSrc: provider.imageSrc,
    imageAlt: provider.imageAlt,
    about: provider.about,
    contact: {
      address: provider.contact.address,
      phone: provider.contact.phone,
    },
    agesServed: provider.ageRange,
    facilityType: provider.careType,
    todayHours: provider.todayHours,
    week: provider.week,
    openings: provider.openings,
    schedule: provider.schedule,
    tuition: `${provider.tuitionDisplay} · ${provider.tuitionContext}`,
    tuitionSource: provider.tuitionSource,
    licenseBegin: provider.licenseBegin,
    licenseExpiration: provider.licenseExpiration,
    match: { score: provider.score, band: provider.band },
    reviewsControlAlignment: provider.id === 'primrose' ? 'end' : 'start',
    reviews: provider.reviews,
  }
}

export function toComparisonProvider(provider: Provider): ComparisonProvider {
  return {
    id: provider.id,
    name: provider.name,
    imageSrc: provider.imageSrc,
    imageAlt: provider.imageAlt,
    location: provider.location,
    miles: provider.miles,
    details: provider.comparisonDetails,
  }
}

export function toTrackingCardData(
  provider: Provider,
  stage: string,
  note?: string
): TrackingCardData {
  return {
    id: provider.id,
    name: provider.shortName || provider.name,
    location: provider.location,
    matchText: `${provider.score}% Match`,
    note: note || (stage === 'chosen' ? '⭐ Chose Caregiver!' : 'Next: Request information'),
    appearance: stage === 'chosen' ? 'chosen' : 'standard',
  }
}
