import { Icon, type IconName } from '../../../../design-system/components/icon/Icon'
import { Text } from '../../../../design-system/components/text/Text'
import styles from './SearchBenefits.module.css'

export interface SearchBenefitProps {
  title: string
  description: string
  icon: IconName
  descriptionTone?: 'brand-800' | 'brand-900'
}

const benefits: SearchBenefitProps[] = [
  {
    title: 'Understand the cost',
    description: 'See tuition and additional fees when providers share them.',
    icon: 'money',
  },
  {
    title: 'Check availability',
    description: 'Explore openings and waitlists, with the date last reported.',
    icon: 'calendar',
    descriptionTone: 'brand-800',
  },
  {
    title: 'Build confidence',
    description: 'Review program details, licensing information, and parent experiences.',
    icon: 'stars',
  },
]

export function SearchBenefit({ title, description, icon, descriptionTone = 'brand-900' }: SearchBenefitProps) {
  return (
    <article className={styles.benefit} data-description-tone={descriptionTone}>
      <div className={styles.benefitTitle}>
        <Icon name={icon} />
        <Text as="h3" variant="body-l" weight="semibold" tone="inherit">{title}</Text>
      </div>
      <Text as="p" tone="inherit">{description}</Text>
    </article>
  )
}

export function SearchBenefits() {
  return (
    <section className={styles.section}>
      <Text as="h2" variant="display-s" tone="inherit" className={styles.sectionTitle}>
        Explore the details that matter
      </Text>
      <div className={styles.benefits}>
        {benefits.map((benefit) => <SearchBenefit key={benefit.title} {...benefit} />)}
      </div>
    </section>
  )
}
