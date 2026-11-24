import type { ReactNode } from 'react'
import { DaycareCard, type DaycareCardData, type DaycareCardProps, type DaycareCardVariant } from './DaycareCard'
import styles from './DaycareCardList.module.css'

export type DaycareCardListProps = Pick<
  DaycareCardProps,
  'onCompareChange' | 'onView' | 'onRequest' | 'onMatchInfo' | 'openIdentity'
> & {
  providers: readonly DaycareCardData[]
  variant: DaycareCardVariant
  columns?: 1 | 2
  selectedIds: readonly string[]
  uniformHeight?: boolean
  boardAction?: (id: string) => ReactNode
  className?: string
}

export function DaycareCardList({
  providers,
  variant,
  columns = variant === 'guest' || variant === 'member' ? 2 : 1,
  selectedIds,
  uniformHeight = false,
  boardAction,
  className = '',
  ...actions
}: DaycareCardListProps) {
  return (
    <div className={`${styles.container} ${className}`}>
      <ul className={styles.list} data-columns={columns} data-list-variant={variant} data-uniform-height={uniformHeight || undefined} aria-label="Daycare providers">
        {providers.map(provider => (
          <li key={provider.id}>
            <DaycareCard
              {...actions}
              provider={provider}
              variant={variant}
              compared={selectedIds.includes(provider.id)}
              boardAction={variant === 'signed-in-reference' ? boardAction?.(provider.id) : undefined}
            />
          </li>
        ))}
      </ul>
    </div>
  )
}
