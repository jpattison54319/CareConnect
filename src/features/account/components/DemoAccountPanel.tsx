import { useRef, useState, type FormEvent } from 'react'
import { Button } from '../../../design-system/components/button/Button'
import { TextField } from '../../../design-system/components/text-field/TextField'
import { clearDemoAccount, readDemoAccount, saveDemoAccount } from '../data/demo-account-storage'
import styles from './DemoAccountPanel.module.css'

export function DemoAccountPanel() {
  const [account, setAccount] = useState(readDemoAccount)
  const [error, setError] = useState('')
  const heading = useRef<HTMLHeadingElement>(null)

  function createAccount(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const fields = new FormData(form)
    const name = String(fields.get('name') ?? '').trim()
    const email = String(fields.get('email') ?? '').trim()

    if (!name) {
      setError('Enter a name.')
      form.querySelector<HTMLInputElement>('#account-name')?.focus()
      return
    }

    try {
      saveDemoAccount({ name, email })
    } catch {
      setError('This browser could not save the demo account. Check your site storage settings.')
      return
    }

    setAccount({ name, email })
    setError('')
    heading.current?.focus()
  }

  function removeAccount() {
    try {
      clearDemoAccount()
    } catch {
      setError('This browser could not clear the demo account. Check your site storage settings.')
      return
    }

    setAccount(null)
    setError('')
    heading.current?.focus()
  }

  return (
    <section className={styles.panel} aria-labelledby="account-heading">
      <h2 className={styles.heading} id="account-heading" ref={heading} tabIndex={-1}>Demo account</h2>
      {account ? (
        <div className={styles.details}>
          <p role="status">Saved as <strong>{account.name}</strong></p>
          <p className={styles.secondaryText}>{account.email}</p>
          <Button onClick={removeAccount}>Clear account</Button>
        </div>
      ) : (
        <form className={styles.form} autoComplete="off" onSubmit={createAccount}>
          <p className={styles.secondaryText}>Use sample details. Your account is saved in this browser.</p>
          <TextField label="Name" id="account-name" name="name" type="text" required />
          <TextField label="Email" id="account-email" name="email" type="email" required />
          <Button variant="primary" type="submit">Create demo account</Button>
        </form>
      )}
      {error && <p className={styles.error} role="alert">{error}</p>}
    </section>
  )
}
