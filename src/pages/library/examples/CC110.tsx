import { useState } from 'react'
import { ComparisonDetailRow } from '../../../features/programs/components/comparison/ComparisonDetailRow'
import { ComparisonMatrix } from '../../../features/programs/components/comparison/ComparisonMatrix'
import type { ComparisonProvider } from '../../../features/programs/components/comparison/comparison-types'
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
const groups = {
  authored: referenceIds,
  kiwi: ['kiwi', 'primrose'],
  empty: [],
} as const
type Group = keyof typeof groups

function providersFor(group: Group) {
  return groups[group].flatMap((id) => {
    const provider = comparisonProviders.get(id)
    return provider ? [provider] : []
  })
}

function ReferenceRow() {
  return (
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
  )
}

export default function CC110() {
  const [specimen, setSpecimen] = useState<'matrix' | 'row'>('matrix')
  const [group, setGroup] = useState<Group>('authored')
  const [selected, setSelected] = useState(() => providersFor('authored'))
  const [strongest, setStrongest] = useState('primrose')
  const [backLabel, setBackLabel] = useState('Back to matches')
  const [action, setAction] = useState('')

  function selectProviders(next: Group) {
    setGroup(next)
    setSelected(providersFor(next))
    setStrongest(next === 'authored' ? 'primrose' : '')
    setAction('')
  }

  function remove(id: string) {
    setSelected((current) => current.filter((item) => item.id !== id))
    if (id === strongest) setStrongest('')
    setAction(`Removed ${id}.`)
  }

  return (
    <>
      <div id="cc110-specimen" className={styles.controls} role="group" aria-label="Comparison specimen">
        <label>
          Component
          <select value={specimen} onChange={(event) => {
            setSpecimen(event.target.value === 'row' ? 'row' : 'matrix')
            setAction('')
          }}>
            <option value="matrix">Comparison matrix</option>
            <option value="row">Detail row reference</option>
          </select>
        </label>
        {specimen === 'matrix' && (
          <>
            <label>
              Provider set
              <select value={group} onChange={(event) => selectProviders(event.target.value as Group)}>
                <option value="authored">Three authored providers</option>
                <option value="kiwi">Kiwi and Primrose</option>
                <option value="empty">Empty selection</option>
              </select>
            </label>
            <label>
              Strongest fit
              <select value={strongest} disabled={selected.length === 0} onChange={(event) => setStrongest(event.target.value)}>
                <option value="">None</option>
                {selected.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
              </select>
            </label>
            <label>
              Return label
              <select value={backLabel} onChange={(event) => setBackLabel(event.target.value)}>
                <option value="Back to matches">Member · Back to matches</option>
                <option value="Back to results">Guest · Back to results</option>
              </select>
            </label>
            <output className={styles.status}>
              {selected.length === 0 ? 'No providers selected for comparison.' : action}
            </output>
          </>
        )}
      </div>
      {specimen === 'row' ? <ReferenceRow /> : (
        <ComparisonMatrix
          providers={selected.map((provider) => ({ ...provider, canRemove: selected.length > 1 }))}
          strongestFitId={strongest}
          backHref="#cc110-specimen"
          backLabel={backLabel}
          onRemove={remove}
          onViewProfile={(id) => setAction(`View Profile for ${id}.`)}
          onRequestInfo={(id) => setAction(`Request Info for ${id}.`)}
        />
      )}
    </>
  )
}
