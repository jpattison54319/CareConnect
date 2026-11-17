import type { ReactNode } from 'react'
import styles from './ComparisonMatrix.module.css'

type ComparisonDetailRowProps = {
  label: string
  values: readonly { providerId: string; value: ReactNode }[]
  appearance?: 'comparison' | 'reference'
}

export function ComparisonDetailRow({ label, values, appearance = 'comparison' }: ComparisonDetailRowProps) {
  return (
    <tr className={styles.detailRow} data-appearance={appearance}>
      <th scope="row" className={styles.criterion}>{label}</th>
      {values.map(({ providerId, value }) => (
        <td key={providerId} className={styles.value} data-provider={providerId}>
          {value}
        </td>
      ))}
    </tr>
  )
}
