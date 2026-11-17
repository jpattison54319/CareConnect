import { useState } from 'react'
import { Text } from '../../../design-system/components/text/Text'
import { SiteHeader } from '../../../features/navigation/components/SiteHeader'
import { SearchCriteriaDialog } from '../../../features/search/components/criteria/SearchCriteriaDialog'
import type {
  CriteriaOverlayContext,
  SearchCriteriaContext,
  SearchCriteriaField,
  SearchCriteriaValues,
} from '../../../features/search/components/criteria/SearchCriteriaForm'
import { SearchCriteriaPage } from '../../../features/search/components/criteria/SearchCriteriaPage'
import { SearchBenefits } from '../../../features/search/components/entry/SearchBenefits'
import { SearchHero } from '../../../features/search/components/entry/SearchHero'
import { createCriteriaExampleValues, criteriaExampleOptions } from '../criteria-demo'
import styles from './CC112.module.css'

const views = [
  ['guest', 'Guest overlay'],
  ['member', 'Member overlay'],
  ['archived', 'Archived full page'],
] as const

const contextLabels: Record<SearchCriteriaContext, string> = {
  guest: 'Guest',
  member: 'Member',
  archived: 'Archived',
}

export default function CC112() {
  const params = new URLSearchParams(window.location.search)
  const canvas = params.has('canvas')
  const context = views.find(([id]) => id === params.get('view'))?.[0] ?? 'guest'
  const liveContext: CriteriaOverlayContext = context === 'member' ? 'member' : 'guest'
  const [open, setOpen] = useState(params.has('open') && context !== 'archived')
  const [quickZip, setQuickZip] = useState('')
  const [profileOpen, setProfileOpen] = useState(false)
  const [overlayValues, setOverlayValues] = useState(createCriteriaExampleValues)
  const [archivedValues, setArchivedValues] = useState(() => createCriteriaExampleValues('archived'))
  const [status, setStatus] = useState('')
  const member = context === 'member'
  const archive = context === 'archived'
  const link = (view: SearchCriteriaContext) => `?view=${view}${canvas ? '&canvas' : ''}`

  function openSearch() {
    if (quickZip) setOverlayValues((current) => ({ ...current, zipCode: quickZip }))
    setStatus('')
    setOpen(true)
  }

  function submit(values: SearchCriteriaValues, source: SearchCriteriaContext) {
    const applied = Object.values(values).filter((value) => value.trim().length > 0).length
    setOpen(false)
    setStatus(`${contextLabels[source]} search submitted with ${applied} ${applied === 1 ? 'criterion' : 'criteria'}.`)
  }

  function back(source: SearchCriteriaContext) {
    if (source === 'archived') {
      window.location.assign(link('guest'))
      return
    }
    setOpen(false)
    setStatus(`Returned to ${source} home.`)
  }

  const home = (
    <>
      <SiteHeader
        variant={member ? 'member' : 'guest-light'}
        homeHref={link(liveContext)}
        items={member ? [
          { id: 'matches', label: 'My matches', href: '/components/CC-107?canvas' },
          { id: 'board', label: 'My board', href: '/components/CC-111?canvas' },
          { id: 'find', label: 'Find childcare', href: link('member') },
        ] : archive ? [{ id: 'find', label: 'Find childcare', href: link('member') }] : []}
        activeId={member || archive ? 'find' : undefined}
        profile={member ? {
          displayName: 'James P', open: profileOpen, onOpenChange: setProfileOpen,
          onLogout: () => window.location.assign(link('guest')),
        } : undefined}
        onLogin={() => window.location.assign('/components/CC-106?canvas&view=direct-login')}
        onJoin={() => window.location.assign('/components/CC-106?canvas&view=direct-signup')}
      />
      <div className={styles.entry}>
        <SearchHero
          variant={archive ? 'advanced-background' : liveContext}
          zipCode={quickZip}
          onZipCodeChange={setQuickZip}
          onSubmit={({ zipCode }) => setStatus(zipCode ? `Matches requested for ${zipCode}.` : 'My matches selected.')}
          onAdvancedSearch={openSearch}
        />
        {!member && <SearchBenefits />}
      </div>
      {archive && (
        <div className={styles.archivedMessage}>
          <Text as="h2" variant="heading-1" tone="inherit">Want help narrowing it down?</Text>
          <Text as="p" tone="inherit">See your personalized matches and keep track of your saved daycares.</Text>
        </div>
      )}
    </>
  )

  return (
    <div className={`${styles.story} ${canvas ? styles.canvas : ''}`}>
      <nav className={styles.views} aria-label="Advanced-search examples">
        {views.map(([id, label]) => (
          <a key={id} href={link(id)} aria-current={context === id ? 'page' : undefined}>{label}</a>
        ))}
      </nav>
      <div className={styles.preview}>
        {archive ? (
          <SearchCriteriaPage
            background={home}
            values={archivedValues}
            options={criteriaExampleOptions}
            onFieldChange={(field, value) => setArchivedValues((current) => ({ ...current, [field]: value }))}
            onSubmit={submit}
            onBack={back}
          />
        ) : home}
        <output className={styles.status}>{status}</output>
      </div>
      <SearchCriteriaDialog
        context={liveContext}
        open={open}
        values={overlayValues}
        options={criteriaExampleOptions}
        onFieldChange={(field: SearchCriteriaField, value) => setOverlayValues((current) => ({ ...current, [field]: value }))}
        onSubmit={submit}
        onBack={back}
        onDismiss={(reason, source) => {
          setOpen(false)
          setStatus(`Closed ${source} search${reason === 'outside' ? ' by clicking outside' : reason === 'escape' ? ' with Escape' : ' with X'}.`)
        }}
      />
    </div>
  )
}
