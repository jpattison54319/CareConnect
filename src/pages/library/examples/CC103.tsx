import { useState } from 'react'
import { HeaderNavigation, type HeaderNavigationItem } from '../../../features/navigation/components/HeaderNavigation'
import { ProfileMenu } from '../../../features/navigation/components/ProfileMenu'
import { SiteHeader, type SiteHeaderProps } from '../../../features/navigation/components/SiteHeader'
import { QuickSearchForm, type QuickSearchSelection } from '../../../features/search/components/entry/QuickSearchForm'
import { SearchHero } from '../../../features/search/components/entry/SearchHero'
import { SearchBenefit, SearchBenefits } from '../../../features/search/components/entry/SearchBenefits'
import styles from './CC103.module.css'

const views = [
  ['guest', 'SiteHeader · Guest light'],
  ['guest-nav', 'SiteHeader · Guest light with navigation'],
  ['guest-dark', 'SiteHeader · Guest dark'],
  ['member', 'SiteHeader · Member'],
  ['navigation', 'HeaderNavigation'],
  ['profile', 'ProfileMenu'],
  ['hero-guest', 'SearchHero · Guest'],
  ['hero-member', 'SearchHero · Member'],
  ['advanced-background', 'SearchHero · Archived'],
  ['zip-guest', 'QuickSearchForm · Guest'],
  ['zip-member', 'QuickSearchForm · Member'],
  ['zip-archived', 'QuickSearchForm · Archived'],
  ['skip-signup', 'QuickSearchForm · Skip sign-up'],
  ['benefit', 'SearchBenefit'],
  ['benefits', 'SearchBenefits'],
] as const
type View = (typeof views)[number][0]

const memberItems = [
  { id: 'matches', label: 'My matches' },
  { id: 'board', label: 'My board' },
  { id: 'find', label: 'Find childcare' },
]
const guestItems = [memberItems[2]]

function HeaderExample({ view, initialActive }: {
  view: 'guest' | 'guest-nav' | 'guest-dark' | 'member' | 'navigation' | 'profile'
  initialActive: string
}) {
  const [profileOpen, setProfileOpen] = useState(false)
  const [activeId, setActiveId] = useState(initialActive)
  const [status, setStatus] = useState('')
  const member = view === 'member'
  const fullNavigation = member || view === 'navigation'
  const items = fullNavigation ? memberItems : view === 'guest' ? [] : guestItems
  const navigation: HeaderNavigationItem[] = items.map(item => ({
    ...item,
    href: '#cc103-header',
    onClick: event => {
      event.preventDefault()
      setActiveId(item.id)
      setStatus(`${item.label} selected.`)
    },
  }))
  const variant: SiteHeaderProps['variant'] = member ? 'member' : view === 'guest-dark' ? 'guest-dark' : 'guest-light'
  const profile = {
    displayName: 'James P',
    open: profileOpen,
    onOpenChange: setProfileOpen,
    onAccountSettings: () => setStatus('Account settings selected.'),
    onCareNeeds: () => setStatus('Care needs & priorities selected.'),
    onLogout: () => setStatus('Log out selected.'),
  }

  return (
    <div id="cc103-header" className={styles.specimen}>
      {view === 'navigation' ? (
        <div className={styles.navigation}><HeaderNavigation items={navigation} activeId={activeId} /></div>
      ) : view === 'profile' ? (
        <div className={styles.profile}><ProfileMenu {...profile} /></div>
      ) : (
        <SiteHeader
          variant={variant}
          homeHref="#cc103-header"
          items={navigation}
          activeId={activeId}
          onLogin={() => setStatus('Log in selected.')}
          onJoin={() => setStatus('Join now selected.')}
          profile={member ? profile : undefined}
        />
      )}
      {fullNavigation && (
        <div className={styles.controls}>
          <label htmlFor="cc103-active">Active item</label>
          <select
            id="cc103-active"
            value={activeId}
            onChange={event => {
              setActiveId(event.currentTarget.value)
              setStatus('')
            }}
          >
            <option value="">None</option>
            {memberItems.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
          </select>
        </div>
      )}
      <output className={styles.status}>{status}</output>
    </div>
  )
}

function EntryExample({ view }: {
  view: 'hero-guest' | 'hero-member' | 'advanced-background' | 'zip-guest' | 'zip-member' | 'zip-archived' | 'skip-signup'
}) {
  const [zipCode, setZipCode] = useState('')
  const [radius, setRadius] = useState(1)
  const [status, setStatus] = useState('')

  function submit({ zipCode: postalCode, radius: miles }: QuickSearchSelection) {
    if (miles != null) {
      setStatus(`Caregiver search requested within ${miles} ${miles === 1 ? 'mile' : 'miles'} of ${postalCode}.`)
    } else {
      setStatus(postalCode ? `Search requested for ${postalCode}.` : 'View my matches selected.')
    }
  }

  const form = { zipCode, onZipCodeChange: setZipCode, onSubmit: submit }
  const advanced = () => setStatus('Advanced search requested.')
  let example
  if (view === 'skip-signup') {
    example = <QuickSearchForm {...form} variant="skip-signup" radius={radius} onRadiusChange={setRadius} className={styles.skip} />
  } else if (view === 'zip-guest') {
    example = <QuickSearchForm {...form} variant="guest" className={styles.quickSearch} />
  } else if (view === 'zip-member' || view === 'zip-archived') {
    example = (
      <QuickSearchForm
        {...form}
        variant={view === 'zip-member' ? 'member' : 'advanced-background'}
        onAdvancedSearch={advanced}
        className={styles.quickSearch}
      />
    )
  } else {
    const variant = view === 'hero-member' ? 'member' : view === 'advanced-background' ? 'advanced-background' : 'guest'
    example = <SearchHero {...form} variant={variant} onAdvancedSearch={advanced} className={styles.hero} />
  }

  return (
    <div className={styles.specimen}>
      {example}
      <output className={styles.status}>{status}</output>
    </div>
  )
}

export default function CC103() {
  const params = new URLSearchParams(window.location.search)
  const [view, setView] = useState<View>(() => views.find(([id]) => id === params.get('view'))?.[0] ?? 'guest')
  const requestedActive = params.get('active')
  const initialActive = requestedActive === '' || memberItems.some(item => item.id === requestedActive)
    ? requestedActive ?? 'find'
    : 'find'

  function changeView(next: View) {
    const url = new URL(window.location.href)
    url.searchParams.set('view', next)
    window.history.replaceState(null, '', url)
    setView(next)
  }

  let example
  switch (view) {
    case 'guest':
    case 'guest-nav':
    case 'guest-dark':
    case 'member':
    case 'navigation':
    case 'profile':
      example = <HeaderExample key={view} view={view} initialActive={initialActive} />
      break
    case 'benefit':
      example = (
        <div className={styles.benefit}>
          <SearchBenefit
            title="Understand the cost"
            description="See tuition and additional fees when providers share them."
            icon="money"
          />
        </div>
      )
      break
    case 'benefits':
      example = <SearchBenefits />
      break
    default:
      example = <EntryExample key={view} view={view} />
  }

  return (
    <div>
      <div className={styles.controls}>
        <label htmlFor="cc103-view">Specimen</label>
        <select id="cc103-view" value={view} onChange={event => changeView(event.currentTarget.value as View)}>
          {views.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </select>
      </div>
      {example}
    </div>
  )
}
