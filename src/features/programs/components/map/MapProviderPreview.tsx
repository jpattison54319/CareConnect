import { Button } from '../../../../design-system/components/button/Button'
import { Text } from '../../../../design-system/components/text/Text'
import { ProviderAttributes } from '../results/ProviderAttributes'
import { ProviderIdentity } from '../results/ProviderIdentity'
import closeIcon from './assets/preview-close.svg'
import styles from './MapProviderPreview.module.css'

export type MapProvider = {
  id: string
  name: string
  weeklyTuition?: number
  tuitionContext?: string
  reportDate?: string
}

export type MapProviderPreviewProps = {
  provider: MapProvider
  score?: number
  variant?: 'letter' | 'score' | 'info'
  id?: string
  onClose: () => void
  onViewProvider: (id: string) => void
}

export function MapProviderPreview({
  provider, score, variant = 'letter', id, onClose, onViewProvider,
}: MapProviderPreviewProps) {
  return (
    <aside id={id} className={styles.preview} data-preview-variant={variant} aria-label={`Provider preview for ${provider.name}`}>
      <button type="button" className={styles.close} aria-label={`Close preview for ${provider.name}`} onClick={onClose}>
        <img src={closeIcon} width={20} height={20} alt="" />
      </button>
      <ProviderIdentity name={provider.name} variant="preview" as="h3" className={styles.name} />
      {score !== undefined && <Text as="p" variant="body-s" weight="semibold" tone="inherit">{score}% match</Text>}
      <ProviderAttributes
        weeklyTuition={provider.weeklyTuition}
        tuitionContext={provider.tuitionContext}
        reportDate={provider.reportDate}
        presentation="preview"
      />
      <Button variant="primary" size="compact" className={styles.view} onClick={() => onViewProvider(provider.id)}
        aria-label={`View daycare ${provider.name} from map`}>
        View daycare
      </Button>
    </aside>
  )
}
