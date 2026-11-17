import { Button } from '../../../../design-system/components/button/Button'
import { Text } from '../../../../design-system/components/text/Text'
import type { AccountPath } from './AccountForm'
import { GuidedMatchNotice } from './GuidedMatchNotice'
import styles from './AccountCompletion.module.css'

export interface AccountCompletionProps {
  path: AccountPath
  matchCount?: number
  onContinue: () => void
  className?: string
}

export function AccountCompletion({ path, matchCount, onContinue, className = '' }: AccountCompletionProps) {
  const guided = path === 'guided'
  const showNotice = guided && matchCount != null

  return (
    <section className={`${styles.completion} ${className}`} data-path={path} data-notice={showNotice}>
      <div className={styles.content}>
        {showNotice && <GuidedMatchNotice count={matchCount} />}
        <Text as="h1" variant="heading-1" tone="inherit">Sign up complete!</Text>
        <Button variant="primary" onClick={onContinue}>
          {guided ? 'View your matches' : 'Find caregivers near you'}
        </Button>
      </div>
    </section>
  )
}
