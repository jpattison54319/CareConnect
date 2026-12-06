import type { ReactNode } from 'react'
import { Button } from '../../../../design-system/components/button/Button'
import { Text } from '../../../../design-system/components/text/Text'
import { CompareSelection } from './CompareSelection'
import { MatchIndicator, type MatchBand } from './MatchIndicator'
import { ProviderAttributes } from './ProviderAttributes'
import { ProviderIdentity } from './ProviderIdentity'
import styles from './DaycareCard.module.css'

export type DaycareCardVariant = 'guest' | 'member' | 'match' | 'signed-in-reference'

export type DaycareCardData = {
  id: string
  name: string
  imageSrc: string
  location?: string
  miles?: number
  careType?: string
  ageRange?: string
  weeklyTuition?: number
  tuitionContext?: string
  reportDate?: string
  availability?: string
  score?: number
  band?: MatchBand
}

export type DaycareCardProps = {
  provider: DaycareCardData
  variant: DaycareCardVariant
  compared?: boolean
  openIdentity?: boolean
  onCompareChange: (id: string, checked: boolean) => void
  onView: (id: string) => void
  onRequest?: (id: string) => void
  onMatchInfo?: (id: string) => void
  boardAction?: ReactNode
}

export function DaycareCard({
  provider,
  variant,
  compared = false,
  openIdentity = variant === 'match',
  onCompareChange,
  onView,
  onRequest,
  onMatchInfo,
  boardAction,
}: DaycareCardProps) {
  const match = variant === 'match'
  const signedInReference = variant === 'signed-in-reference'
  const viewProvider = () => onView(provider.id)
  const photo = <img src={provider.imageSrc} alt="" width={176} height={132} className={styles.photo} />

  return (
    <article className={styles.card} aria-label={provider.name} data-provider-id={provider.id} data-result-variant={variant}>
      <div className={styles.layout}>
        <div className={styles.photoSlot}>
          {openIdentity ? (
            <button type="button" onClick={viewProvider} aria-label={`Open ${provider.name} from photo`} className={styles.photoAction}>
              {photo}
            </button>
          ) : photo}
        </div>
        <div className={styles.content}>
          <ProviderIdentity name={provider.name} location={provider.location} miles={provider.miles} onOpen={openIdentity ? viewProvider : undefined} />
          <ProviderAttributes {...provider} />
        </div>
        <div className={styles.actions}>
          {match && provider.score !== undefined && provider.band !== undefined && (
            <MatchIndicator
              score={provider.score}
              band={provider.band}
              onInfo={onMatchInfo && (() => onMatchInfo(provider.id))}
            />
          )}
          <div className={styles.actionList}>
            <Button variant="secondary" onClick={viewProvider} aria-label={`View daycare ${provider.name}`}>View daycare</Button>
            <CompareSelection
              checked={compared}
              providerName={provider.name}
              onChange={checked => onCompareChange(provider.id, checked)}
            />
            {signedInReference && boardAction && <div className={styles.boardAction}>{boardAction}</div>}
            {!match && onRequest && (
              <button type="button" className={styles.request} onClick={() => onRequest(provider.id)} aria-label={`Request info from ${provider.name}`}>
                <Text variant="body-s" weight="bold" tone="inherit">Request info</Text>
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
