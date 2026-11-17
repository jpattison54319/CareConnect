import { useRef, useState } from 'react'
import { Button } from '../../../design-system/components/button/Button'
import { MapAttribution } from '../../../features/programs/components/map/MapAttribution'
import { DaycareMarker, MapInfoCard, MapMatchScore, type MapInfoPhase } from '../../../features/programs/components/map/MapMarkers'
import { MapProviderPreview, type MapProviderPreviewProps } from '../../../features/programs/components/map/MapProviderPreview'
import { MapResultsLayout, type MapResultsLayoutProps } from '../../../features/programs/components/map/MapResultsLayout'
import { ProviderIdentity } from '../../../features/programs/components/results/ProviderIdentity'
import { guestMapProviders, guestMarkers, matchedProviders, memberMarkers } from '../result-examples'
import styles from './CC108.module.css'

const components = [
  ['layout', 'MapResultsLayout'],
  ['letter', 'DaycareMarker'],
  ['score', 'MapMatchScore'],
  ['info', 'MapInfoCard'],
  ['preview', 'MapProviderPreview'],
  ['attribution', 'MapAttribution'],
] as const

const phases = [
  ['', 'Interactive'],
  ['rest', 'Rest'],
  ['spin-1', 'Spin 1'],
  ['spin-2', 'Spin 2'],
  ['active', 'Active'],
] as const

type Component = (typeof components)[number][0]
type LayoutVariant = MapResultsLayoutProps['variant']
type PreviewVariant = NonNullable<MapProviderPreviewProps['variant']>

const scoreExamples = [matchedProviders[0], matchedProviders[2], matchedProviders[3]]
const letterExample = guestMapProviders[2]

export default function CC108() {
  const [component, setComponent] = useState<Component>('layout')
  const [layoutVariant, setLayoutVariant] = useState<LayoutVariant>('guest')
  const [previewVariant, setPreviewVariant] = useState<PreviewVariant>('letter')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [phase, setPhase] = useState<MapInfoPhase | ''>('')
  const [previewOpen, setPreviewOpen] = useState(true)
  const [feedback, setFeedback] = useState('')
  const previewToggle = useRef<HTMLButtonElement>(null)

  function select(id: string | null) {
    setSelectedId(id)
    setFeedback(id ? `Marker selected · ${id}` : 'Marker closed')
  }

  function viewProvider(id: string) {
    setFeedback(`View daycare · ${id}`)
  }

  function closePreview() {
    setPreviewOpen(false)
    setFeedback('Preview closed')
    previewToggle.current?.focus()
  }

  function specimen() {
    switch (component) {
      case 'layout': {
        const guest = layoutVariant === 'guest'
        const providers = guest ? guestMapProviders : matchedProviders
        return (
          <MapResultsLayout
            variant={layoutVariant}
            markers={guest ? guestMarkers : memberMarkers}
            selectedId={selectedId}
            onSelect={select}
            onViewProvider={viewProvider}
            results={(
              <ul className={styles.mapProviders} aria-label="Example providers">
                {providers.map(provider => (
                  <li key={provider.id}>
                    <ProviderIdentity {...provider} variant="compact" onOpen={() => viewProvider(provider.id)} />
                  </li>
                ))}
              </ul>
            )}
          />
        )
      }
      case 'letter':
        return (
          <div className={styles.markers}>
            <DaycareMarker
              provider={letterExample}
              letter="A"
              open={selectedId === letterExample.id}
              onOpenChange={open => select(open ? letterExample.id : null)}
              onViewProvider={viewProvider}
            />
          </div>
        )
      case 'score':
      case 'info':
        return (
          <div className={styles.markers}>
            {scoreExamples.map(provider => {
              const props = {
                provider, score: provider.score, band: provider.band,
                open: selectedId === provider.id,
                onOpenChange: (open: boolean) => {
                  setPhase('')
                  select(open ? provider.id : null)
                },
                onViewProvider: viewProvider,
              }
              return component === 'info'
                ? <MapInfoCard key={provider.id} phase={phase || undefined} {...props} />
                : <MapMatchScore key={provider.id} {...props} />
            })}
          </div>
        )
      case 'preview': {
        const provider = previewVariant === 'letter' ? letterExample : scoreExamples[0]
        return (
          <div className={styles.preview}>
            {previewOpen && (
              <MapProviderPreview
                provider={provider}
                score={previewVariant === 'letter' ? undefined : scoreExamples[0].score}
                variant={previewVariant}
                onClose={closePreview}
                onViewProvider={viewProvider}
              />
            )}
          </div>
        )
      }
      case 'attribution':
        return <div className={styles.attribution}><MapAttribution showExampleNotice /></div>
    }
  }

  return (
    <>
      <div className={styles.controls}>
        <label className={styles.field}>
          Component
          <select id="cc108-component" value={component} onChange={event => {
            setComponent(event.currentTarget.value as Component)
            setSelectedId(null)
            setPhase('')
            setPreviewOpen(true)
            setFeedback('')
          }}>
            {components.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
        </label>
        {component === 'layout' && (
          <>
            <label className={styles.field}>
              Map variant
              <select id="cc108-layout-variant" value={layoutVariant} onChange={event => {
                setLayoutVariant(event.currentTarget.value as LayoutVariant)
                setSelectedId(null)
                setFeedback('')
              }}>
                <option value="guest">Guest</option>
                <option value="member">Member</option>
              </select>
            </label>
          </>
        )}
        {component === 'info' && (
          <>
            <label className={styles.field}>
              Animation phase
              <select id="cc108-phase" value={phase} onChange={event => {
                setPhase(event.currentTarget.value as MapInfoPhase | '')
                setSelectedId(null)
                setFeedback('')
              }}>
                {phases.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
              </select>
            </label>
          </>
        )}
        {component === 'preview' && (
          <>
            <label className={styles.field}>
              Preview variant
              <select id="cc108-preview-variant" value={previewVariant} onChange={event => {
                setPreviewVariant(event.currentTarget.value as PreviewVariant)
                setPreviewOpen(true)
                setFeedback('')
              }}>
                <option value="letter">Lettered marker</option>
                <option value="score">Score marker</option>
                <option value="info">Info card</option>
              </select>
            </label>
            <Button ref={previewToggle} size="compact" onClick={() => {
              if (previewOpen) closePreview()
              else {
                setPreviewOpen(true)
                setFeedback('Preview opened')
              }
            }}>
              {previewOpen ? 'Hide preview' : 'Show preview'}
            </Button>
          </>
        )}
        <output className={styles.feedback}>{feedback}</output>
      </div>
      {specimen()}
    </>
  )
}
