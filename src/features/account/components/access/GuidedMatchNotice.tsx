import { Text } from '../../../../design-system/components/text/Text'
import check from './guided-notice-check.svg'
import styles from './GuidedMatchNotice.module.css'

export interface GuidedMatchNoticeProps {
  count: number
  className?: string
}

export function GuidedMatchNotice({ count, className = '' }: GuidedMatchNoticeProps) {
  const number = new Intl.NumberFormat('en-US').format(count)

  return (
    <div className={`${styles.notice} ${className}`}>
      <img src={check} width={28} height={28} alt="" />
      <Text as="p" variant="body-l" weight="semibold" tone="inherit">
        We’ve found {number} {count === 1 ? 'caregiver match' : 'caregiver matches'}.
      </Text>
    </div>
  )
}
