import { useEffect, useRef, useState } from 'react'
import { useApp } from '../../app/routing/useApp'
import { Button } from '../../design-system/components/button/Button'
import { Text } from '../../design-system/components/text/Text'
import { carePriorityLabels } from '../../features/preferences/data/priority-preferences'
import styles from './SettingsPage.module.css'

const sections = [
  ['profile', 'Profile'],
  ['care-needs', 'Care needs'],
  ['match-priorities', 'Match priorities'],
] as const

type SettingsSection = (typeof sections)[number][0]
const notSet = 'Not set'

export function SettingsPage() {
  const { user, savedPreferences, resetPreferences, navigate } = useApp()
  const [section, setSection] = useState<SettingsSection>('care-needs')
  const heading = useRef<HTMLHeadingElement>(null)
  const focusSection = useRef(false)

  useEffect(() => {
    heading.current?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    if (!focusSection.current) return
    focusSection.current = false
    const target = document.getElementById('settings-' + section)
    target?.focus({ preventScroll: true })
    target?.scrollIntoView({ block: 'nearest' })
  }, [section])

  if (!user) {
    return (
      <section className={styles.page} aria-labelledby="settings-title">
        <h1 ref={heading} id="settings-title" tabIndex={-1}>Account settings</h1>
        <Button onClick={() => navigate({ route: 'account', accountMode: 'login', afterSignIn: 'settings' })}>Log in</Button>
      </section>
    )
  }

  function edit(preferenceEdit: 'care' | 'priorities') {
    resetPreferences()
    navigate({ route: 'onboarding', step: preferenceEdit === 'priorities' && savedPreferences ? 6 : 1, preferenceEdit })
  }

  const children = savedPreferences?.children.flatMap(({ month, year }) =>
    month || year ? [[month, year].filter(Boolean).join(' ')] : [])
  const careRows = [
    ['When care is needed', savedPreferences?.careStart || notSet],
    ['Type of care', savedPreferences?.careKinds.join(', ') || notSet],
    ['Travel distance', savedPreferences ? `${savedPreferences.radius} mi` : notSet],
    ['Weekly budget', savedPreferences ? `$${savedPreferences.weeklyBudget}${savedPreferences.weeklyBudget === 700 ? '+' : ''} / week` : notSet],
    ['Children needing care', children?.join(', ') || notSet],
    ['Care schedule', savedPreferences?.schedule || notSet],
  ]

  return (
    <section className={styles.page} aria-labelledby="settings-title">
      <h1 ref={heading} id="settings-title" tabIndex={-1}>Account settings</h1>
      <p className={styles.intro}>Review and update your account and care preferences.</p>
      <div className={styles.layout}>
        <nav className={styles.navigation} aria-label="Account settings sections">
          {sections.map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-current={section === id ? 'true' : undefined}
              onClick={() => {
                if (section === id) {
                  document.getElementById('settings-' + id)?.focus()
                } else {
                  focusSection.current = true
                  setSection(id)
                }
              }}
            >{label}</button>
          ))}
        </nav>
        <div className={styles.panels}>
          {section === 'profile' ? (
            <section className={styles.panel} aria-labelledby="settings-profile">
              <h2 id="settings-profile" tabIndex={-1}>Profile</h2>
              <dl className={styles.careRows}>
                <div><dt>Name</dt><dd>{user.name}</dd></div>
                <div><dt>Email address</dt><dd>{user.email}</dd></div>
              </dl>
            </section>
          ) : (
            <>
              <section className={styles.panel} aria-labelledby="settings-care-needs">
                <div className={styles.panelHeader}>
                  <div>
                    <h2 id="settings-care-needs" tabIndex={-1}>Care needs</h2>
                    <Text as="p" variant="body-s" tone="inherit">Changes will be used for your future matches.</Text>
                  </div>
                  <Button className={styles.edit} size="compact" aria-label="Edit care needs" onClick={() => edit('care')}>Edit</Button>
                </div>
                <dl className={styles.careRows}>
                  {careRows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
                </dl>
              </section>
              <section className={styles.panel} aria-labelledby="settings-match-priorities">
                <div className={styles.panelHeader}>
                  <div>
                    <h2 id="settings-match-priorities" tabIndex={-1}>Match priorities</h2>
                    <Text as="p" variant="body-s" tone="inherit">Importance ratings from 1 to 5</Text>
                  </div>
                  <Button className={styles.edit} size="compact" aria-label="Edit match priorities" onClick={() => edit('priorities')}>Edit</Button>
                </div>
                <div className={styles.ratings}>
                  {[carePriorityLabels.slice(0, 4), carePriorityLabels.slice(4)].map((group) => (
                    <dl key={group[0][0]}>
                      {group.map(([key, label]) => (
                        <div key={key}><dt>{key === 'experience' ? 'Parent experiences' : label}</dt><dd>{savedPreferences?.priorities[key] ?? notSet}</dd></div>
                      ))}
                    </dl>
                  ))}
                </div>
              </section>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
