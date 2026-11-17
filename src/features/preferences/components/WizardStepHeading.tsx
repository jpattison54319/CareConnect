import type { ReactNode } from 'react'
import { Text } from '../../../design-system/components/text/Text'
import styles from './WizardStepHeading.module.css'

type WizardStepHeadingProps = {
  title: string
  description?: ReactNode
  id?: string
  as?: 'h1' | 'h2' | 'h3'
  align?: 'center' | 'start'
  className?: string
}

export function WizardStepHeading({
  title,
  description,
  id,
  as = 'h1',
  align = 'center',
  className = '',
}: WizardStepHeadingProps) {
  return (
    <header className={`${styles.heading} ${className}`} data-align={align}>
      <Text as={as} variant="heading-1" tone="inherit" id={id} className={styles.title} tabIndex={-1}>{title}</Text>
      {description != null && <Text as="p" variant="body-s" tone="inherit" className={styles.description}>{description}</Text>}
    </header>
  )
}
