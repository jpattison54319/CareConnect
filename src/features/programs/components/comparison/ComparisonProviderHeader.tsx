import { Button } from '../../../../design-system/components/button/Button'
import { Text } from '../../../../design-system/components/text/Text'
import { ProviderIdentity } from '../results/ProviderIdentity'
import type { ComparisonProvider } from './comparison-types'
import styles from './ComparisonMatrix.module.css'

type ComparisonProviderHeaderProps = {
  provider: ComparisonProvider
  strongestFit?: boolean
  onViewProfile: (id: string) => void
  onRequestInfo: (id: string) => void
  onRemove?: (id: string) => void
}

export function ComparisonProviderHeader({
  provider,
  strongestFit = false,
  onViewProfile,
  onRequestInfo,
  onRemove,
}: ComparisonProviderHeaderProps) {
  const location = provider.miles === undefined ? provider.location : `${provider.location} • ${provider.miles} mi`
  return (
    <th className={styles.provider} scope="col" aria-label={provider.name} data-provider={provider.id}>
      <div className={styles.providerTop}>
        <div className={styles.fit}>
          {strongestFit && <span className={styles.fitLabel}>⁂ Best overall match</span>}
        </div>
        <ProviderIdentity name={provider.name} as="h2" variant="compact" className={styles.name} />
      </div>
      <div className={styles.providerDetails}>
        <img src={provider.imageSrc} alt={provider.imageAlt} className={styles.photo} />
        <div className={styles.providerLocation}>
          <Text as="p" variant="body-m" tone="inherit">{location}</Text>
          {onRemove && (
            <button
              type="button"
              className={styles.remove}
              aria-label={`Remove ${provider.name}`}
              disabled={provider.canRemove === false}
              onClick={() => onRemove(provider.id)}
            >
              Remove
            </button>
          )}
        </div>
      </div>
      <div className={styles.providerActions}>
        <Button
          size="compact"
          className={styles.action}
          aria-label={`View profile for ${provider.name}`}
          onClick={() => onViewProfile(provider.id)}
        >
          View Profile
        </Button>
        <Button
          size="compact"
          variant="primary"
          className={styles.action}
          aria-label={`Request info from ${provider.name}`}
          onClick={() => onRequestInfo(provider.id)}
        >
          Request Info
        </Button>
      </div>
    </th>
  )
}
