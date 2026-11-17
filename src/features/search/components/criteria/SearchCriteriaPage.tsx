import type { ReactNode } from 'react'
import { Text } from '../../../../design-system/components/text/Text'
import { SearchCriteriaForm, type SearchCriteriaFormProps } from './SearchCriteriaForm'
import styles from './SearchCriteriaPage.module.css'

export type SearchCriteriaPageProps = Omit<SearchCriteriaFormProps<'archived'>, 'context'> & {
  background?: ReactNode
}

export function SearchCriteriaPage({ background, ...form }: SearchCriteriaPageProps) {
  return (
    <div className={styles.page}>
      {background}
      <section className={styles.section} aria-label="Advanced search">
        <Text as={background == null ? 'h1' : 'h2'} variant="heading-1" tone="inherit" className={styles.title}>
          Advanced search
        </Text>
        <SearchCriteriaForm {...form} context="archived" />
      </section>
    </div>
  )
}
