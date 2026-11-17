import type { ReactNode } from 'react'
import { Text } from '../../../../design-system/components/text/Text'
import styles from './ProviderAttributes.module.css'

const dollars = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 0,
})

export type ProviderAttributesProps = {
  careType?: string
  ageRange?: string
  weeklyTuition?: number
  tuitionContext?: string
  reportDate?: string
  availability?: string
  presentation?: 'card' | 'preview'
  className?: string
}

export function ProviderAttributes({
  careType,
  ageRange,
  weeklyTuition,
  tuitionContext,
  reportDate,
  availability,
  presentation = 'card',
  className = '',
}: ProviderAttributesProps) {
  const care = [careType, ageRange].filter(Boolean).join('  ·  ')
  const tuition = weeklyTuition === undefined ? null : `${dollars.format(weeklyTuition)} / week`
  const tuitionLine = [tuition, tuitionContext].filter(Boolean).join(' · ')

  return (
    <div className={`${styles.attributes} ${presentation === 'preview' ? styles.preview : ''} ${className}`}>
      {care && <Text as="p" variant="body-s" className={styles.care}>{care}</Text>}
      {tuition && (
        <>
          <Text as="p" variant={presentation === 'preview' ? 'body-s' : 'body-l'} weight={presentation === 'preview' ? 'semibold' : 'bold'} tone="action">{tuitionLine}</Text>
          {reportDate && <Text as="p" variant="caption" tone="muted">Parent-reported · {reportDate}</Text>}
        </>
      )}
      {availability && <Text as="p" variant="body-s" tone="muted">{availability}</Text>}
    </div>
  )
}

export type ProviderInfoRowProps = {
  label: ReactNode
  value: ReactNode
  variant?: 'inline' | 'stacked'
  className?: string
}

export function ProviderInfoRow({ label, value, variant = 'inline', className = '' }: ProviderInfoRowProps) {
  return (
    <dl className={`${styles.infoRow} ${styles[variant]} ${className}`}>
      <Text as="dt" variant="body-m" weight="semibold">{label}</Text>
      <Text as="dd" variant="body-m" tone="muted">{value}</Text>
    </dl>
  )
}
