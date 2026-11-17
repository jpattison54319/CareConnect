import { useState } from 'react'
import { Button } from '../../../design-system/components/button/Button'
import { SiteHeader } from '../../../features/navigation/components/SiteHeader'
import type { HeaderNavigationItem } from '../../../features/navigation/components/HeaderNavigation'
import { QuickSearchForm, type QuickSearchSelection } from '../../../features/search/components/entry/QuickSearchForm'
import { SearchHero } from '../../../features/search/components/entry/SearchHero'
import { SearchBenefits } from '../../../features/search/components/entry/SearchBenefits'
import { SearchCriteriaDialog } from '../../../features/search/components/criteria/SearchCriteriaDialog'
import { createCriteriaExampleValues, criteriaExampleOptions } from '../criteria-demo'
import styles from './CC103.module.css'

const views = [
  ['guest', 'Guest home'],
  ['member', 'Member search'],
  ['skip-signup', 'Skip sign-up'],
  ['guest-dark', 'Dark guest header'],
  ['advanced-background', 'Archived search background'],
] as const
type View = (typeof views)[number][0]

const memberItems = [
  { id: 'matches', label: 'My matches' },
  { id: 'board', label: 'My board' },
  { id: 'find', label: 'Find childcare' },
]

function hrefFor(view: View, canvas: boolean) {
  return `?view=${view}${canvas ? '&canvas' : ''}`
}

export default function CC103() {
  const params = new URLSearchParams(window.location.search)
  const canvas = params.has('canvas')
  const requestedView = views.find(([id]) => id === params.get('view'))?.[0] ?? 'guest'
  const [view, setView] = useState<View>(requestedView)
  const [profileOpen, setProfileOpen] = useState(false)
  const [activeId, setActiveId] = useState<string | undefined>(params.get('active') ?? 'find')
  const [zipCode, setZipCode] = useState('')
  const [radius, setRadius] = useState(1)
  const [advancedOpen, setAdvancedOpen] = useState(false)
  const [criteria, setCriteria] = useState(createCriteriaExampleValues)
  const [message, setMessage] = useState('')
  const member = view === 'member'
  const dark = view === 'guest-dark'
  const guestHome = view === 'guest'
  const skip = view === 'skip-signup'
  const archive = view === 'advanced-background'

  const navigation: HeaderNavigationItem[] = (member ? memberItems : guestHome ? [] : memberItems.slice(-1))
    .map(item => ({
      ...item,
      href: '#cc103-status',
      onClick: (event) => {
        event.preventDefault()
        setActiveId(item.id)
        if (member && item.id === 'find') openAdvanced()
        else setMessage(`${item.label} selected.`)
      },
    }))

  function submitSearch({ zipCode: postalCode, radius: submittedRadius }: QuickSearchSelection) {
    if (submittedRadius != null) {
      setMessage(`Caregiver search within ${submittedRadius} ${submittedRadius === 1 ? 'mile' : 'miles'} of ${postalCode}.`)
    } else {
      setMessage(postalCode ? `Search submitted for ${postalCode}.` : 'My matches selected.')
    }
  }

  function openAdvanced() {
    setCriteria(previous => ({ ...previous, zipCode }))
    setAdvancedOpen(true)
  }

  return (
    <div className={`${styles.story} ${canvas ? styles.canvas : ''}`}>
      <nav className={styles.views} aria-label="Search entry examples">
        {views.map(([id, label]) => (
          <a href={hrefFor(id, canvas)} key={id} aria-current={view === id ? 'page' : undefined}>
            {label}
          </a>
        ))}
        {member && <Button variant="tertiary" onClick={() => setActiveId(undefined)}>Clear active link</Button>}
      </nav>

      <div className={styles.preview}>
        <SiteHeader
          variant={member ? 'member' : dark ? 'guest-dark' : 'guest-light'}
          homeHref={hrefFor(member ? 'member' : 'guest', canvas)}
          items={navigation}
          activeId={activeId}
          onLogin={() => setMessage('Log in selected.')}
          onJoin={() => setMessage('Join now selected.')}
          profile={member ? {
            displayName: 'James P',
            open: profileOpen,
            onOpenChange: setProfileOpen,
            onAccountSettings: () => setMessage('Account settings selected.'),
            onCareNeeds: () => setMessage('Care needs and priorities selected.'),
            onLogout: () => {
              setView('guest')
              setMessage('Logged out of the member example.')
            },
          } : undefined}
        />
        {skip ? (
          <QuickSearchForm
            variant="skip-signup"
            zipCode={zipCode}
            onZipCodeChange={setZipCode}
            radius={radius}
            onRadiusChange={setRadius}
            onSubmit={submitSearch}
          />
        ) : (
          <div className={styles.entry}>
            <SearchHero
              variant={member ? 'member' : archive ? 'advanced-background' : 'guest'}
              zipCode={zipCode}
              onZipCodeChange={setZipCode}
              onSubmit={submitSearch}
              onAdvancedSearch={openAdvanced}
            />
            {!member && <SearchBenefits />}
          </div>
        )}
        <output className={styles.status} id="cc103-status">{message}</output>
      </div>

      <SearchCriteriaDialog
        open={advancedOpen}
        context={member ? 'member' : 'guest'}
        values={criteria}
        options={criteriaExampleOptions}
        requiredFields={['zipCode']}
        onFieldChange={(field, value) => setCriteria(previous => ({ ...previous, [field]: value }))}
        onSubmit={values => {
          setZipCode(values.zipCode)
          submitSearch({ zipCode: values.zipCode })
          setAdvancedOpen(false)
        }}
        onBack={() => setAdvancedOpen(false)}
        onDismiss={() => setAdvancedOpen(false)}
      />
    </div>
  )
}
