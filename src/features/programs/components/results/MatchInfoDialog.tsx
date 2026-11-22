import { Dialog } from '../../../../design-system/components/dialog/Dialog'
import { Text } from '../../../../design-system/components/text/Text'
import styles from './MatchInfoDialog.module.css'

export function MatchInfoDialog({ onClose }: { onClose: () => void }) {
  return (
    <Dialog
      open
      title="What does a match mean?"
      description="A match shows how well a childcare provider fits what matters to your family. A higher score means a closer fit."
      onClose={onClose}
      variant="inquiry"
    >
      <Text as="p" variant="body-s" className={styles.details}>
        Matching considers the type of care you need, when you need it, travel distance, cost, schedule, and openings.
        Your priorities can also include things like safety, staff stability, and other parents’ experiences.
        The scores shown here are examples.
      </Text>
    </Dialog>
  )
}
