import { Text } from '../../../../design-system/components/text/Text'
import styles from './ProviderIdentity.module.css'

export type ProviderIdentityProps = {
  name: string
  location?: string
  miles?: number
  variant?: 'result' | 'heading' | 'compact' | 'preview'
  as?: 'h1' | 'h2' | 'h3' | 'span'
  onOpen?: () => void
  className?: string
}

export function ProviderIdentity({
  name,
  location,
  miles,
  variant = 'result',
  as = 'h2',
  onOpen,
  className = '',
}: ProviderIdentityProps) {
  const titleStyle = variant === 'compact' || variant === 'preview'
    ? { variant: variant === 'preview' ? 'body-m' : 'body-l', weight: 'bold' } as const
    : { variant: variant === 'heading' ? 'display-s' : 'heading-1' } as const
  const locationLine = [location, miles === undefined ? undefined : `${miles} miles away`]
    .filter(Boolean)
    .join('  ·  ')

  return (
    <div className={`${styles.identity} ${className}`}>
      <Text as={as} {...titleStyle}>
        {onOpen ? <button type="button" onClick={onOpen} className={styles.nameAction}>{name}</button> : name}
      </Text>
      {locationLine && <Text as="p" variant="body-s" tone="muted" className={styles.location}>{locationLine}</Text>}
    </div>
  )
}
