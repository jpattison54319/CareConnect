import { useRef, useState } from 'react'
import { Button } from '../../../design-system/components/button/Button'
import type { DialogCloseReason } from '../../../design-system/components/dialog/Dialog'
import { Text } from '../../../design-system/components/text/Text'
import { SearchCriteriaDialog } from '../../../features/search/components/criteria/SearchCriteriaDialog'
import {
  SearchCriteriaForm,
  type SearchCriteriaContext,
  type SearchCriteriaField,
  type SearchCriteriaValues,
} from '../../../features/search/components/criteria/SearchCriteriaForm'
import { createCriteriaExampleValues, criteriaExampleOptions } from '../criteria-demo'
import styles from './CC112.module.css'

const views = [
  ['guest', 'Guest dialog'],
  ['member', 'Member dialog'],
  ['archived', 'Archived criteria form'],
] as const

const contextLabels: Record<SearchCriteriaContext, string> = {
  guest: 'Guest',
  member: 'Member',
  archived: 'Archived',
}

const dismissalLabels: Record<DialogCloseReason, string> = {
  closeButton: 'with X',
  escape: 'with Escape',
  outside: 'by clicking outside',
}

function CriteriaExample({ context, initiallyOpen }: { context: SearchCriteriaContext; initiallyOpen: boolean }) {
  const [open, setOpen] = useState(initiallyOpen)
  const [values, setValues] = useState(() => createCriteriaExampleValues(context))
  const [status, setStatus] = useState('')
  const launcher = useRef<HTMLButtonElement>(null)

  function finish(message: string) {
    if (open) {
      setOpen(false)
      const url = new URL(window.location.href)
      if (url.searchParams.has('open')) {
        url.searchParams.delete('open')
        window.history.replaceState(null, '', url)
        requestAnimationFrame(() => launcher.current?.focus({ preventScroll: true }))
      }
    }
    setStatus(message)
  }

  function submit(submitted: SearchCriteriaValues, source: SearchCriteriaContext) {
    const count = Object.values(submitted).filter(value => value.trim().length > 0).length
    finish(`${contextLabels[source]} search submitted with ${count} ${count === 1 ? 'criterion' : 'criteria'}.`)
  }

  const form = {
    values,
    options: criteriaExampleOptions,
    onFieldChange: (field: SearchCriteriaField, value: string) => setValues(current => ({ ...current, [field]: value })),
    onSubmit: submit,
    onBack: (source: SearchCriteriaContext) => finish(`Back selected in the ${source} criteria form.`),
  }

  return (
    <>
      {context === 'archived' ? (
        <section className={styles.archived} aria-labelledby="cc112-archived-title">
          <Text as="h1" variant="heading-1" id="cc112-archived-title">Advanced search</Text>
          <SearchCriteriaForm {...form} context="archived" />
        </section>
      ) : (
        <>
          <div className={styles.launcher}>
            <Button ref={launcher} variant="primary" onClick={() => {
              setStatus('')
              setOpen(true)
            }}>
              Advanced search
            </Button>
          </div>
          <SearchCriteriaDialog
            {...form}
            context={context}
            open={open}
            onDismiss={(reason, source) => finish(`Closed the ${source} search ${dismissalLabels[reason]}.`)}
          />
        </>
      )}
      <output className={styles.status}>{status}</output>
    </>
  )
}

export default function CC112() {
  const params = new URLSearchParams(window.location.search)
  const [context, setContext] = useState<SearchCriteriaContext>(() => views.find(([id]) => id === params.get('view'))?.[0] ?? 'guest')

  function changeContext(next: SearchCriteriaContext) {
    const url = new URL(window.location.href)
    url.searchParams.set('view', next)
    url.searchParams.delete('open')
    window.history.replaceState(null, '', url)
    setContext(next)
  }

  return (
    <div>
      <div className={styles.controls}>
        <label htmlFor="cc112-view">Specimen</label>
        <select id="cc112-view" value={context} onChange={event => changeContext(event.currentTarget.value as SearchCriteriaContext)}>
          {views.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </select>
      </div>
      <CriteriaExample key={context} context={context} initiallyOpen={context !== 'archived' && params.has('open')} />
    </div>
  )
}
