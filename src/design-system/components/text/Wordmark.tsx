import { Text } from './Text'
import styles from './Wordmark.module.css'

type WordmarkProps = {
  inverse?: boolean
  className?: string
}

export function Wordmark({ inverse = false, className }: WordmarkProps) {
  const classes = [styles.wordmark, inverse && styles.inverse, className].filter(Boolean).join(' ')

  return (
    <Text variant="display-s" tone="inherit" className={classes}>
      CareConnect
    </Text>
  )
}
