import { useState } from 'react'
import { SiteHeader } from '../../../features/navigation/components/SiteHeader'
import { ComparisonDetailRow } from '../../../features/programs/components/comparison/ComparisonDetailRow'
import { ComparisonMatrix } from '../../../features/programs/components/comparison/ComparisonMatrix'
import type { ComparisonProvider } from '../../../features/programs/components/comparison/comparison-types'
import { ExampleInquiryDialog } from '../ExampleInquiryDialog'
import { libraryProviders } from '../providers'
import styles from './CC110.module.css'

type ProviderId = (typeof libraryProviders)[number]['id']
const referenceIds = ['primrose', 'little-oaks', 'ridge-mill'] as const

// D09 sample sourced from Kiwi's profile 659:4545. The profile shows an
// individual five-star review and leaves the aggregate rating and count open.
const kiwiProfileSample: ComparisonProvider['details'] = {
  match: '49% match',
  availability: '~3 month wait',
  tuition: '$275 / week · Full-time toddler',
  ages: 'newborn-12yrs',
  hours: 'Mon–Fri • 6:30 AM–6 PM',
  facility: 'Daycare',
  license: 'License began June 13, 2011 • Continuous',
  rating: '★ 5 / 5 in the sample parent review',
}

const sampleDetails: Record<ProviderId, ComparisonProvider['details']> = {
  primrose: {
    match: '98% match • Best fit',
    availability: '1 spot opening next month',
    tuition: '$275 / week (Toddler, full-time)',
    ages: '6 weeks - 5 years',
    hours: 'Mon-Fri • 6:30 AM - 6:00 PM',
    facility: 'Accredited Childcare Center',
    license: 'State Licensed • Zero violations',
    rating: '★ 4.9 / 5 rating (42 parent reviews)',
  },
  'little-oaks': {
    match: '77% match • Good fit',
    availability: 'Available now',
    tuition: '$240 / week (Toddler, full-time)',
    ages: '8 weeks - 5 years',
    hours: 'Mon-Fri • 7:00 AM - 5:30 PM',
    facility: 'Licensed Home Daycare',
    license: 'State Licensed • Zero violations',
    rating: '★ 4.6 / 5 rating (12 parent reviews)',
  },
  'ridge-mill': {
    match: '67% match • Partial fit',
    availability: '3-month waitlist',
    tuition: '$310 / week (Toddler, full-time, meals included)',
    ages: '12 weeks - 6 years',
    hours: 'Mon-Fri • 6:00 AM - 5:30 PM',
    facility: 'Montessori Daycare Center',
    license: 'State Licensed • 1 resolved note',
    rating: '★ 4.8 / 5 rating (35 parent reviews)',
  },
  kiwi: kiwiProfileSample,
}

const comparisonProviders = new Map<string, ComparisonProvider>(
  libraryProviders.map((provider) => [provider.id, {
    ...provider,
    imageAlt: `Illustrative classroom for ${provider.name}`,
    details: sampleDetails[provider.id],
  }]),
)
const memberLinks = [
  { id: 'matches', label: 'My matches', href: '/components/CC-107?canvas&state=match' },
  { id: 'board', label: 'My board', href: '/components/CC-111?canvas' },
  { id: 'find', label: 'Find childcare', href: '/components/CC-103?canvas' },
]

function ReferenceRow() {
  return (
    <details className={styles.reference}>
      <summary>Detail row reference</summary>
      <div className={styles.referenceViewport} role="region" aria-label="Detail row specimen" tabIndex={0}>
        <table className={styles.referenceTable} aria-label="Availability detail row reference">
          <colgroup>
            <col className={styles.referenceLabel} />
            <col className={styles.referenceValue} />
            <col className={styles.referenceValue} />
            <col />
          </colgroup>
          <tbody>
            <ComparisonDetailRow
              label="Availability"
              appearance="reference"
              values={referenceIds.map((id) => ({ providerId: id, value: '[Openings / waitlist]' }))}
            />
          </tbody>
        </table>
      </div>
    </details>
  )
}

export default function CC110() {
  const params = new URLSearchParams(window.location.search)
  const [session, setSession] = useState<'guest' | 'member'>(() => params.get('session') === 'guest' ? 'guest' : 'member')
  const [selected, setSelected] = useState(() => {
    const supplied = params.get('selected')
    const ids = supplied === null ? referenceIds : supplied.split(',')
    return [...new Set(ids)].flatMap((id) => {
      const provider = comparisonProviders.get(id)
      return provider ? [provider] : []
    })
  })
  const [strongest, setStrongest] = useState(() => {
    const id = params.get('strongest') ?? 'primrose'
    return selected.some((provider) => provider.id === id) ? id : ''
  })
  const [requestId, setRequestId] = useState<string>()
  const [profileOpen, setProfileOpen] = useState(false)
  const member = session === 'member'
  const recipient = selected.find(({ id }) => id === requestId)

  function viewProfile(id: string) {
    const search = new URLSearchParams({
      canvas: '', provider: id, session, from: 'compare', selected: selected.map((item) => item.id).join(','), strongest,
    })
    window.location.assign(`/components/CC-109?${search}`)
  }

  function remove(id: string) {
    setSelected((current) => current.filter((item) => item.id !== id))
    if (id === strongest) setStrongest('')
  }

  return (
    <>
      <div className={styles.controls} role="group" aria-label="Comparison example">
        <label>
          Session
          <select value={session} onChange={(event) => {
            setSession(event.target.value === 'guest' ? 'guest' : 'member')
            setProfileOpen(false)
          }}>
            <option value="guest">Guest</option>
            <option value="member">Member</option>
          </select>
        </label>
        <label>
          Strongest fit
          <select value={strongest} onChange={(event) => setStrongest(event.target.value)}>
            <option value="">None</option>
            {selected.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
          </select>
        </label>
        <ReferenceRow />
        {selected.length === 0 && <p className={styles.empty} role="status">No providers selected for comparison.</p>}
      </div>
      <ComparisonMatrix
        providers={selected.map((provider) => ({ ...provider, canRemove: selected.length > 1 }))}
        strongestFitId={strongest}
        backHref={member ? memberLinks[0].href : '/components/CC-107?canvas&state=guest'}
        onRemove={remove}
        onViewProfile={viewProfile}
        onRequestInfo={setRequestId}
        header={
          <SiteHeader
            variant={member ? 'member' : 'guest-light'}
            homeHref="/"
            items={member ? memberLinks : memberLinks.slice(2)}
            activeId="find"
            onLogin={member ? undefined : () => window.location.assign('/components/CC-106?canvas&view=direct-login')}
            onJoin={member ? undefined : () => window.location.assign('/components/CC-106?canvas&view=direct-signup')}
            profile={member ? {
              displayName: 'James P',
              open: profileOpen,
              onOpenChange: setProfileOpen,
              onLogout: () => {
                setProfileOpen(false)
                setSession('guest')
              },
            } : undefined}
          />
        }
      />
      {recipient && (
        <ExampleInquiryDialog
          recipient={recipient}
          onReturn={() => setRequestId(undefined)}
          onDismiss={() => setRequestId(undefined)}
        />
      )}
    </>
  )
}
