import { useState, type ReactNode } from 'react'
import { ContextBackLink } from '../../../../design-system/components/context-back-link/ContextBackLink'
import { Text } from '../../../../design-system/components/text/Text'
import { MatchIndicator, type MatchBand } from '../results/MatchIndicator'
import { ProviderInfoRow } from '../results/ProviderAttributes'
import { ProviderIdentity } from '../results/ProviderIdentity'
import { DaycareHours, type WeeklyHours } from './DaycareHours'
import type { ParentReviewData } from './ParentReview'
import { ProviderContact, type ProviderContactDetails } from './ProviderContact'
import { ProviderReviews } from './ProviderReviews'
import styles from './ProviderProfileLayout.module.css'

export type ProfileSession = 'guest' | 'member'

export type ProviderProfileContext = {
  providerId: string
  session: ProfileSession
}

export type ProviderProfileData = {
  id: string
  name: string
  imageSrc: string
  imageAlt: string
  about: string
  contact: ProviderContactDetails
  agesServed: string
  facilityType: string
  todayHours: string
  week: WeeklyHours
  openings: string
  schedule: string
  tuition: string
  tuitionSource: string
  licenseBegin: string
  licenseExpiration: string
  reviews: readonly ParentReviewData[]
  reviewsControlAlignment?: 'start' | 'end'
  match?: { score: number; band: MatchBand }
}

type ProviderProfileLayoutProps = {
  provider: ProviderProfileData
  session: ProfileSession
  header?: ReactNode
  boardActions?: ReactNode
  backHref: string
  backLabel?: string
  reviewsExpanded: boolean
  onReviewsExpanded: (context: ProviderProfileContext, expanded: boolean) => void
  onRequestInfo: (context: ProviderProfileContext) => void
  onBack?: () => void
}

export function ProviderProfileLayout({
  provider,
  session,
  header,
  boardActions,
  backHref,
  backLabel = 'Back to matches',
  reviewsExpanded,
  onReviewsExpanded,
  onRequestInfo,
  onBack,
}: ProviderProfileLayoutProps) {
  const [hoursOpen, setHoursOpen] = useState(false)
  const context = { providerId: provider.id, session }

  return (
    <article className={styles.profile} data-provider={provider.id} data-session={session}>
      {header}
      <div className={styles.content}>
        <ContextBackLink
          variant="profile"
          href={backHref}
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
          {backLabel}
        </ContextBackLink>
        <div className={styles.hero}>
          <div className={styles.name}>
            {session === 'member' && provider.match && (
              <MatchIndicator {...provider.match} className={styles.match} showLabel={false} />
            )}
            <ProviderIdentity name={provider.name} variant="heading" as="h1" />
          </div>
          {boardActions && <div className={styles.actions}>{boardActions}</div>}
        </div>

        <div className={styles.summary}>
          <div className={styles.photo}>
            <img src={provider.imageSrc} alt={provider.imageAlt} />
          </div>
          <div className={styles.overview}>
            <ProviderContact contact={provider.contact} onRequestInfo={() => onRequestInfo(context)} />
            <section className={styles.about} aria-label="About this provider">
              <Text as="h2" variant="heading-1" className={styles.aboutHeading}>About this provider</Text>
              <Text as="p" variant="body-m" className={styles.description}>{provider.about}</Text>
              <div className={styles.aboutFacts}>
                <ProviderInfoRow className={styles.fact} variant="stacked" label="Ages served" value={provider.agesServed} />
                <ProviderInfoRow className={styles.fact} variant="stacked" label="Facility type" value={provider.facilityType} />
                <ProviderInfoRow className={styles.fact} variant="stacked" label="Hours" value={
                  <DaycareHours today={provider.todayHours} week={provider.week} open={hoursOpen} onOpenChange={setHoursOpen} />
                } />
              </div>
            </section>
          </div>
        </div>

        <div className={styles.bottom}>
          <div className={styles.details}>
            <section className={styles.detail}>
              <Text as="h2" variant="body-l" weight="bold">Care &amp; availability</Text>
              <div className={styles.pair}>
                <ProviderInfoRow className={styles.fact} variant="stacked" label="Openings" value={provider.openings} />
                <ProviderInfoRow className={styles.fact} variant="stacked" label="Schedule options" value={provider.schedule} />
              </div>
            </section>
            <section className={styles.detail}>
              <Text as="h2" variant="body-l" weight="bold">Tuition &amp; fees</Text>
              <div className={styles.tuition}>
                <Text as="p" variant="body-l" weight="bold" tone="action">{provider.tuition}</Text>
                <Text as="p" variant="caption" tone="muted">{provider.tuitionSource}</Text>
              </div>
            </section>
            <section className={`${styles.detail} ${styles.license}`}>
              <Text as="h2" variant="body-l" weight="bold">Licensing &amp; safety</Text>
              <div className={styles.pair}>
                <ProviderInfoRow className={styles.fact} variant="stacked" label="License begin date" value={provider.licenseBegin} />
                <ProviderInfoRow className={styles.fact} variant="stacked" label="License expiration date" value={provider.licenseExpiration} />
              </div>
            </section>
          </div>
          <div className={styles.reviews}>
            <ProviderReviews
              reviews={provider.reviews}
              expanded={reviewsExpanded}
              onExpandedChange={(expanded) => onReviewsExpanded(context, expanded)}
              controlAlignment={provider.reviewsControlAlignment}
              session={session}
            />
          </div>
        </div>
      </div>
    </article>
  )
}
