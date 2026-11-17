import { useId, useLayoutEffect, useRef, useState } from 'react'
import { Text } from '../../../../design-system/components/text/Text'
import { StarRating, type ReviewRating } from './StarRating'
import caret from './assets/review-caret.svg'
import styles from './ProviderReviews.module.css'

export type ParentReviewData = {
  id: string
  rating: ReviewRating
  reviewer: string
  date: string
  dateTime?: string
  body: string
  preview?: string
}

type ParentReviewProps = {
  review: ParentReviewData
  expanded: boolean
  onExpandedChange: (expanded: boolean) => void
}

export function ParentReview({ review, expanded, onExpandedChange }: ParentReviewProps) {
  const copy = useRef<HTMLParagraphElement>(null)
  const id = useId()
  const [truncates, setTruncates] = useState(false)
  const collapsed = truncates && !expanded

  useLayoutEffect(() => {
    const paragraph = copy.current
    if (!paragraph) return
    const observer = new ResizeObserver(() => {
      const lineHeight = Number.parseFloat(getComputedStyle(paragraph).lineHeight)
      setTruncates(paragraph.offsetHeight > 3 * lineHeight)
    })
    observer.observe(paragraph)
    return () => observer.disconnect()
  }, [])

  return (
    <article className={styles.review} aria-labelledby={`${id}-name`}>
      <div className={styles.meta}>
        <StarRating rating={review.rating} />
        <Text as="h3" id={`${id}-name`} className={styles.reviewer} variant="body-l" weight="bold">{review.reviewer}</Text>
        <span className={styles.divider} aria-hidden="true">|</span>
        <Text as="time" dateTime={review.dateTime} variant="body-s" tone="muted">{review.date}</Text>
      </div>
      <div className={styles.copy} data-truncated={collapsed} id={`${id}-body`}>
        <p ref={copy} aria-hidden={collapsed && review.preview ? true : undefined}>{review.body}</p>
        {collapsed && review.preview && <p className={styles.visuallyHidden}>{review.preview}</p>}
      </div>
      {truncates && (
        <button
          type="button"
          className={styles.read}
          aria-expanded={expanded}
          aria-controls={`${id}-body`}
          onClick={() => onExpandedChange(!expanded)}
        >
          <img src={caret} alt="" />
          {expanded ? 'Read less' : 'Read more'}
        </button>
      )}
    </article>
  )
}
