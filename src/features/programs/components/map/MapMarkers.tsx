import { useId, useLayoutEffect, useRef, type CSSProperties } from 'react'
import type { MatchBand } from '../results/MatchIndicator'
import { InfoArtwork, LetterArtwork, ScoreArtwork, type MapInfoPhase } from './PinArtwork'
import { MapProviderPreview, type MapProvider } from './MapProviderPreview'
import styles from './MapMarkers.module.css'

export type { MapInfoPhase } from './PinArtwork'
export type MapPosition = { x: number; y: number }

export type MarkerProps = {
  provider: MapProvider
  open: boolean
  onOpenChange: (open: boolean) => void
  onViewProvider: (id: string) => void
  position?: MapPosition
  externalPreviewId?: string
}

type PinStyle =
  | { kind: 'letter'; letter: string }
  | { kind: 'score'; score: number; band: MatchBand }
  | { kind: 'info'; score: number; band: MatchBand; phase?: MapInfoPhase }

function ProviderMarker({
  provider, open, onOpenChange, onViewProvider, position, appearance, externalPreviewId,
}: MarkerProps & { appearance: PinStyle }) {
  const generatedId = useId()
  const previewId = externalPreviewId ?? generatedId
  const pin = useRef<HTMLButtonElement>(null)
  const previewRef = useRef<HTMLDivElement>(null)
  const phase = appearance.kind === 'info' ? appearance.phase : undefined
  const expanded = phase === undefined ? open : phase === 'active'
  const animate = appearance.kind === 'info' && phase === undefined && expanded
  const markerName = appearance.kind === 'letter' ? `Marker ${appearance.letter}` : `${appearance.score}% match`
  const coords = position && {
    '--pin-x': `${position.x}%`,
    '--pin-y': `${position.y}%`,
  } as CSSProperties

  useLayoutEffect(() => {
    if (expanded && !externalPreviewId) {
      previewRef.current?.querySelector('button')?.focus({ preventScroll: true })
    }
  }, [expanded, externalPreviewId])

  function close() {
    onOpenChange(false)
    pin.current?.focus()
  }

  return (
    <div
      className={styles.marker}
      data-positioned={position ? 'true' : undefined}
      data-pin-near-top={position && position.y < 22 ? 'true' : undefined}
      data-open={expanded}
      data-kind={appearance.kind}
      data-static-phase={phase}
      data-intro={animate || undefined}
      style={coords}
      onKeyDown={event => {
        if (expanded && event.key === 'Escape') {
          event.stopPropagation()
          close()
        }
      }}
    >
      <button
        className={styles.pin}
        type="button"
        ref={pin}
        aria-label={`${markerName}, ${provider.name}`}
        data-map-marker={position ? provider.id : undefined}
        aria-expanded={expanded}
        aria-controls={expanded ? previewId : undefined}
        onClick={() => onOpenChange(!expanded)}
      >
        {appearance.kind === 'letter' && <LetterArtwork letter={appearance.letter} />}
        {appearance.kind === 'score' && <ScoreArtwork score={appearance.score} band={appearance.band} open={expanded} />}
        {appearance.kind === 'info' && (
          <InfoArtwork score={appearance.score} band={appearance.band} phase={phase ?? (expanded ? 'active' : 'rest')} animate={animate} />
        )}
      </button>
      {expanded && !externalPreviewId && (
        <div ref={previewRef} className={styles.previewAnchor}>
          <MapProviderPreview
            id={previewId}
            provider={provider}
            score={appearance.kind === 'letter' ? undefined : appearance.score}
            variant={appearance.kind}
            onClose={close}
            onViewProvider={onViewProvider}
          />
        </div>
      )}
    </div>
  )
}

export function DaycareMarker({ letter, ...props }: MarkerProps & { letter: string }) {
  return <ProviderMarker {...props} appearance={{ kind: 'letter', letter }} />
}

export function MapMatchScore({ score, band, ...props }: MarkerProps & { score: number; band: MatchBand }) {
  return <ProviderMarker {...props} appearance={{ kind: 'score', score, band }} />
}

export function MapInfoCard({
  score, band, phase, ...props
}: MarkerProps & { score: number; band: MatchBand; phase?: MapInfoPhase }) {
  return <ProviderMarker {...props} appearance={{ kind: 'info', score, band, phase }} />
}
