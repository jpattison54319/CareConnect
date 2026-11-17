import { Icon } from '../../../../design-system/components/icon/Icon'
import styles from './ProviderReviews.module.css'

export type ReviewRating = 1 | 2 | 3 | 4 | 5

export function StarRating({ rating }: { rating: ReviewRating }) {
  return (
    <span className={styles.stars} role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: rating }, (_, index) => <Icon key={index} name="star-filled" />)}
    </span>
  )
}
