import { useState } from 'react'
import { SiteHeader } from '../../../features/navigation/components/SiteHeader'
import type { WeeklyHours } from '../../../features/programs/components/profile/DaycareHours'
import {
  ProviderProfileLayout,
  type ProfileSession,
  type ProviderProfileContext,
  type ProviderProfileData,
} from '../../../features/programs/components/profile/ProviderProfileLayout'
import { AddToBoard } from '../../../features/programs/components/tracking/AddToBoard'
import { ExampleInquiryDialog } from '../ExampleInquiryDialog'
import { libraryProviders } from '../providers'
import styles from './CC109.module.css'

const findHref = '/components/CC-103?canvas'
const findLink = { id: 'find', label: 'Find childcare', href: findHref }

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

export default function CC109() {
  const params = new URLSearchParams(window.location.search)
  const [providerId, setProviderId] = useState(() => params.get('provider') ?? profiles[0].id)
  const [session, setSession] = useState<ProfileSession>(() => params.get('session') === 'guest' ? 'guest' : 'member')
  const [profileOpen, setProfileOpen] = useState(false)
  const [reviews, setReviews] = useState<ProviderProfileContext | null>(null)
  const [request, setRequest] = useState<ProviderProfileContext | null>(null)
  const [saved, setSaved] = useState<ReadonlySet<string>>(() => new Set(
    params.get('saved')?.split(',').filter((id) => profiles.some((profile) => profile.id === id)),
  ))
  const provider = profiles.find(({ id }) => id === providerId) ?? profiles[0]
  const requestProvider = profiles.find(({ id }) => id === request?.providerId)
  const member = session === 'member'
  const from = params.get('from')
  const comparisonSearch = new URLSearchParams({ canvas: '', session })
  for (const key of ['selected', 'strongest']) {
    const value = params.get(key)
    if (value !== null) comparisonSearch.set(key, value)
  }
  const matchHref = `/components/CC-107?canvas&state=${member ? 'match' : 'guest'}`
  const boardSearch = new URLSearchParams({ saved: [...saved].join(',') })
  if (params.has('canvas')) boardSearch.set('canvas', '')
  const boardHref = `/components/CC-111?${boardSearch}`
  const mapHref = `/components/CC-108?${params.has('canvas') ? 'canvas&' : ''}state=${session}`
  const returnLinks = {
    compare: { href: `/components/CC-110?${comparisonSearch}`, label: 'Back to comparison' },
    board: { href: boardHref, label: 'Back to board' },
    map: { href: mapHref, label: 'Back to map' },
  }
  const returnLink = from === 'compare' || from === 'board' || from === 'map'
    ? returnLinks[from]
    : { href: matchHref, label: 'Back to matches' }
  const memberLinks = [
    { id: 'matches', label: 'My matches', href: matchHref },
    { id: 'board', label: 'My board', href: boardHref },
    findLink,
  ]

  function changeSession(value: ProfileSession) {
    setSession(value)
    setProfileOpen(false)
  }

  function showAccountExample() {
    window.location.assign('/components/CC-106?canvas')
  }

  return (
    <>
      <div className={styles.switcher} role="group" aria-label="Profile example">
        <label>
          Provider
          <select value={provider.id} onChange={(event) => setProviderId(event.target.value)}>
            {profiles.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
          </select>
        </label>
        <label>
          Session
          <select value={session} onChange={(event) => changeSession(event.target.value === 'guest' ? 'guest' : 'member')}>
            <option value="guest">Guest</option>
            <option value="member">Member</option>
          </select>
        </label>
      </div>
      <ProviderProfileLayout
        key={`${provider.id}-${session}`}
        provider={provider}
        session={session}
        backHref={returnLink.href}
        backLabel={returnLink.label}
        header={
          <SiteHeader
            homeHref="/"
            variant={member ? 'member' : 'guest-light'}
            items={member ? memberLinks : [findLink]}
            activeId="find"
            onLogin={member ? undefined : showAccountExample}
            onJoin={member ? undefined : showAccountExample}
            profile={member ? {
              displayName: 'James P',
              open: profileOpen,
              onOpenChange: setProfileOpen,
              onLogout: () => changeSession('guest'),
            } : undefined}
          />
        }
        boardActions={
          <div className={styles.board} data-session={session}>
            <AddToBoard
              saved={saved.has(provider.id)}
              onAdd={() => setSaved((current) => new Set(current).add(provider.id))}
              onRemove={() => setSaved((current) => {
                const next = new Set(current)
                next.delete(provider.id)
                return next
              })}
            />
            <a href={boardHref}>View board</a>
          </div>
        }
        reviewsExpanded={reviews?.providerId === provider.id && reviews.session === session}
        onReviewsExpanded={(context, expanded) => setReviews(expanded ? context : null)}
        onRequestInfo={setRequest}
      />
      {requestProvider && (
        <ExampleInquiryDialog
          recipient={requestProvider}
          onReturn={() => setRequest(null)}
          onDismiss={() => setRequest(null)}
        />
      )}
    </>
  )
}
