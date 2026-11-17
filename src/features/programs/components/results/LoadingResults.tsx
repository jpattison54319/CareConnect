import type { ReactNode } from 'react'
import { Button } from '../../../../design-system/components/button/Button'
import { Text } from '../../../../design-system/components/text/Text'
import { ABCNewtonCradle } from './ABCNewtonCradle'
import styles from './LoadingResults.module.css'

export type LoadingResultsVariant = 'member-matches' | 'member-search' | 'guest-search'

export type LoadingResultsProps = {
  variant: LoadingResultsVariant
  header?: ReactNode
  className?: string
}

export function LoadingResults({ variant, header, className = '' }: LoadingResultsProps) {
  return (
    <div className={`${styles.page} ${className}`} data-results-status={variant}>
      {header}
      <div className={styles.content} role="status">
        <Text as="h1" variant="display-l" tone="inherit" className={styles.title}>Loading matches...</Text>
        <ABCNewtonCradle />
      </div>
    </div>
  )
}

export type EmptyMatchesProps = {
  onFindMatches: () => void
  header?: ReactNode
  className?: string
}

export function EmptyMatches({ onFindMatches, header, className = '' }: EmptyMatchesProps) {
  return (
    <div className={`${styles.page} ${className}`} data-results-status="empty-matches">
      {header}
      <div className={styles.content}>
        <Text as="h1" variant="display-l" tone="inherit" className={styles.title}>You have no matches</Text>
        <Text as="p" variant="body-l" tone="inherit" className={styles.description}>
          Go through onboarding to get matches - creating an account is optional
        </Text>
        <Button variant="primary" onClick={onFindMatches}>Find your matches</Button>
      </div>
    </div>
  )
}
