import { useState } from 'react'
import { DaycareHours, type WeeklyHours } from '../../../features/programs/components/profile/DaycareHours'
import { ParentReview } from '../../../features/programs/components/profile/ParentReview'
import { ProviderContact } from '../../../features/programs/components/profile/ProviderContact'
import {
  ProviderProfileLayout,
  type ProfileSession,
  type ProviderProfileData,
} from '../../../features/programs/components/profile/ProviderProfileLayout'
import { ProviderReviews } from '../../../features/programs/components/profile/ProviderReviews'
import { StarRating, type ReviewRating } from '../../../features/programs/components/profile/StarRating'
import { libraryProviders } from '../providers'
import styles from './CC109.module.css'

const specimens = [
  ['hours', 'Weekly hours'],
  ['contact', 'Provider contact'],
  ['review', 'Parent review'],
  ['reviews', 'Review collection'],
  ['rating', 'Star rating'],
  ['profile', 'Provider profile layout'],
] as const
type Specimen = (typeof specimens)[number][0]

const week: WeeklyHours = [
  { day: 'Monday', hours: '6:30 AM–6 PM' },
  { day: 'Tuesday', hours: '6:30 AM–6 PM' },
  { day: 'Wednesday', hours: '6:30 AM–6 PM' },
  { day: 'Thursday', hours: '6:30 AM–6 PM' },
  { day: 'Friday', hours: '6:30 AM–6 PM' },
  { day: 'Saturday', hours: 'Closed' },
  { day: 'Sunday', hours: 'Closed' },
]

// The eight profile frames repeat the same sample narrative and parent review (D09).
const sampleAbout = "Primrose School of Canal Winchester is an accredited daycare located in the Canal Winchester area that offers infant, toddler, preschool, pre-kindergarten and after school programs. For over 40 years Primrose preschools has been a trusted household name and a nationally recognized daycare provider committed to forging a path that leads to a brighter future for all children."
const sampleReview = "Our family has had a wonderful experience at Primrose School of Canal Winchester. From the very beginning, the teachers and staff have created a welcoming, nurturing, and safe environment where our child has been able to learn, grow, and thrive.\nThe dedication, patience, and genuine care shown by the teachers are truly remarkable. They take the time to get to know each child individually and make learning both engaging and fun. We have seen tremendous growth not only academically, but also socially and emotionally."

const profiles = libraryProviders.map((provider): ProviderProfileData => {
  return {
    id: provider.id,
    name: provider.name,
    imageSrc: provider.imageSrc,
    imageAlt: `Illustrative classroom for ${provider.name}`,
    about: sampleAbout,
    contact: { address: 'address and city', phone: '###-###-####' },
    agesServed: 'newborn-12yrs',
    facilityType: 'Daycare',
    todayHours: week[0].hours,
    week,
    openings: '~3 month wait',
    schedule: '[Full-time / Part-time]',
    tuition: '$275 / week · Full-time toddler',
    tuitionSource: 'Reported by parents, verify with provider',
    licenseBegin: 'June 13, 2011',
    licenseExpiration: 'Continuous',
    match: { score: provider.score, band: provider.band },
    reviewsControlAlignment: provider.id === 'primrose' ? 'end' : 'start',
    reviews: Array.from({ length: 8 }, (_, index) => ({
      id: `${provider.id}-review-${index + 1}`,
      rating: 5,
      reviewer: 'Emma R.',
      date: 'Mar 13, 2024',
      dateTime: '2024-03-13',
      body: sampleReview,
      preview: sampleReview.split('\n')[0],
    })),
  }
})

function ProviderSpecimen({ specimen, provider, session, rating, today }: {
  specimen: Specimen
  provider: ProviderProfileData
  session: ProfileSession
  rating: ReviewRating
  today: string
}) {
  const [expanded, setExpanded] = useState(false)
  const [action, setAction] = useState('')

  if (specimen === 'profile') {
    return (
      <>
        <output className={styles.report}>{action}</output>
        <ProviderProfileLayout
          provider={provider}
          session={session}
          backHref="#cc109-specimen"
          backLabel="Back to specimens"
          reviewsExpanded={expanded}
          onReviewsExpanded={(context, open) => {
            setExpanded(open)
            setAction(`${open ? 'Expanded' : 'Collapsed'} reviews for ${context.providerId} (${context.session}).`)
          }}
          onRequestInfo={(context) => setAction(`Request Info for ${context.providerId} (${context.session}).`)}
        />
      </>
    )
  }

  return (
    <div className={styles.specimen}>
      <output className={styles.report}>{action}</output>
      {specimen === 'hours' && (
        <DaycareHours today={today} week={provider.week} open={expanded} onOpenChange={setExpanded} />
      )}
      {specimen === 'contact' && (
        <div className={styles.contact}>
          <ProviderContact contact={provider.contact} onRequestInfo={() => setAction(`Request Info for ${provider.id}.`)} />
        </div>
      )}
      {specimen === 'review' && (
        <div className={styles.review}>
          <ParentReview review={provider.reviews[0]} expanded={expanded} onExpandedChange={setExpanded} />
        </div>
      )}
      {specimen === 'reviews' && (
        <div className={styles.collection}>
          <ProviderReviews
            reviews={provider.reviews}
            session={session}
            controlAlignment={provider.reviewsControlAlignment}
            expanded={expanded}
            onExpandedChange={setExpanded}
          />
        </div>
      )}
      {specimen === 'rating' && <StarRating rating={rating} />}
    </div>
  )
}

export default function CC109() {
  const [specimen, setSpecimen] = useState<Specimen>('hours')
  const [providerId, setProviderId] = useState(profiles[0].id)
  const [session, setSession] = useState<ProfileSession>('member')
  const [today, setToday] = useState(week[0].hours)
  const [rating, setRating] = useState<ReviewRating>(5)
  const provider = profiles.find(({ id }) => id === providerId) ?? profiles[0]
  return (
    <>
      <div id="cc109-specimen" className={styles.switcher} role="group" aria-label="Provider specimen">
        <label>
          Component
          <select value={specimen} onChange={(event) => setSpecimen(event.target.value as Specimen)}>
            {specimens.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
        {(specimen === 'contact' || specimen === 'profile' || specimen === 'reviews') && (
          <label>
            Provider
            <select value={provider.id} onChange={(event) => setProviderId(event.target.value)}>
              {profiles.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
            </select>
          </label>
        )}
        {(specimen === 'profile' || specimen === 'reviews') && (
          <label>
            Session
            <select value={session} onChange={(event) => setSession(event.target.value === 'guest' ? 'guest' : 'member')}>
              <option value="guest">Guest</option>
              <option value="member">Member</option>
            </select>
          </label>
        )}
        {specimen === 'hours' && (
          <label>
            Today
            <select value={today} onChange={(event) => setToday(event.target.value)}>
              <option value={week[0].hours}>Weekday</option>
              <option value="Closed">Weekend</option>
            </select>
          </label>
        )}
        {specimen === 'rating' && (
          <label>
            Rating
            <select value={rating} onChange={(event) => setRating(Number(event.target.value) as ReviewRating)}>
              {[1, 2, 3, 4, 5].map((value) => <option value={value} key={value}>{value}</option>)}
            </select>
          </label>
        )}
      </div>
      <ProviderSpecimen
        key={`${specimen}-${provider.id}-${session}`}
        specimen={specimen}
        provider={provider}
        session={session}
        today={today}
        rating={rating}
      />
    </>
  )
}
