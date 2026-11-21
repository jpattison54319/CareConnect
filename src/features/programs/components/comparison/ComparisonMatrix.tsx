import { useId, useRef, type CSSProperties, type ReactNode } from 'react'
import { ContextBackLink } from '../../../../design-system/components/context-back-link/ContextBackLink'
import { Text } from '../../../../design-system/components/text/Text'
import { ComparisonDetailRow } from './ComparisonDetailRow'
import { ComparisonProviderHeader } from './ComparisonProviderHeader'
import { comparisonCriteria, type ComparisonProvider } from './comparison-types'
import styles from './ComparisonMatrix.module.css'

type ComparisonMatrixProps = {
  providers: readonly ComparisonProvider[]
  strongestFitId?: string
  header?: ReactNode
  backHref: string
  backLabel?: string
  onViewProfile: (id: string) => void
  onRequestInfo: (id: string) => void
  onRemove?: (id: string) => void
  onBack?: () => void
}

export function ComparisonMatrix({
  providers,
  strongestFitId,
  header,
  backHref,
  backLabel = 'Back to matches',
  onViewProfile,
  onRequestInfo,
  onRemove,
  onBack,
}: ComparisonMatrixProps) {
  const titleId = useId()
  const board = useRef<HTMLDivElement>(null)
  const columns = { '--cc-comparison-provider-count': providers.length } as CSSProperties

  return (
    <div className={styles.page}>
      {header}
      <div className={styles.intro}>
        <ContextBackLink
          href={backHref}
          variant="comparison"
          className={styles.back}
          onClick={
            onBack
              ? (e) => {
                  e.preventDefault()
                  onBack()
                }
              : undefined
          }
        >
          <span>{backLabel}</span>
        </ContextBackLink>
        <Text as="h1" id={titleId} variant="display-l" className={styles.title}>Compare providers</Text>
        <Text as="p" variant="body-l" className={styles.description}>See how your top choices stack up across cost, availability, and care details.</Text>
      </div>
      {providers.length > 0 && (
        <div ref={board} role="region" aria-label="Provider comparison" className={styles.board} tabIndex={0}>
          <div className={styles.matrix} style={columns}>
            <div className={styles.plates} aria-hidden="true">
              {providers.map(({ id }) => <div key={id} className={styles.plate} data-strongest-fit={id === strongestFitId} />)}
            </div>
            <table className={styles.table} aria-labelledby={titleId}>
              <colgroup>
                <col className={styles.criteriaColumn} />
                {providers.map(({ id }) => <col key={id} />)}
              </colgroup>
              <thead>
                <tr>
                  <th scope="col" className={styles.omitted}>
                    <span className={styles.visuallyHidden}>Criterion</span>
                  </th>
                  {providers.map((provider) => (
                    <ComparisonProviderHeader
                      key={provider.id}
                      provider={provider}
                      strongestFit={strongestFitId === provider.id}
                      onViewProfile={onViewProfile}
                      onRequestInfo={onRequestInfo}
                      onRemove={onRemove && ((id) => {
                        onRemove(id)
                        board.current?.focus({ preventScroll: true })
                      })}
                    />
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonCriteria.map(([key, label]) => (
                  <ComparisonDetailRow
                    key={key}
                    label={label}
                    values={providers.map(({ id, details }) => ({ providerId: id, value: details[key] }))}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
