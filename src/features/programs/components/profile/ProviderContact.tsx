import { Button } from '../../../../design-system/components/button/Button'
import { Text } from '../../../../design-system/components/text/Text'
import { ProviderInfoRow } from '../results/ProviderAttributes'
import styles from './ProviderContact.module.css'

export type ProviderContactDetails = {
  address: string
  phone: string
  addressHref?: string
  phoneHref?: string
}

type ProviderContactProps = {
  contact: ProviderContactDetails
  onRequestInfo: () => void
}

export function ProviderContact({ contact, onRequestInfo }: ProviderContactProps) {
  const { address, phone, addressHref, phoneHref } = contact
  return (
    <section className={styles.contact} aria-label="Contact this provider">
      <Text as="h2" variant="heading-1">Contact this provider</Text>
      <div className={styles.rows}>
        <ProviderInfoRow className={styles.row} label="Location:" value={addressHref ? <a href={addressHref}>{address}</a> : address} />
        <ProviderInfoRow className={styles.row} label="Phone number:" value={phoneHref ? <a href={phoneHref}>{phone}</a> : phone} />
      </div>
      <Button variant="primary" className={styles.request} onClick={onRequestInfo}>Request Info</Button>
    </section>
  )
}
