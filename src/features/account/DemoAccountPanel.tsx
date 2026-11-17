import { useRef, useState, type FormEvent } from 'react'
import { clearDemoAccount, readDemoAccount, saveDemoAccount } from './demo-account-storage'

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
    <section aria-labelledby="account-heading">
      <h2 id="account-heading" ref={heading} tabIndex={-1}>Demo account</h2>
      {account ? (
        <div className="account-details">
          <p role="status">Saved as <strong>{account.name}</strong></p>
          <p className="secondary-text">{account.email}</p>
          <button type="button" onClick={removeAccount}>Clear account</button>
        </div>
      ) : (
        <form className="account-form" autoComplete="off" onSubmit={createAccount}>
          <p className="secondary-text">Use sample details. Your account is saved in this browser.</p>
          <div className="form-field">
            <label htmlFor="account-name">Name</label>
            <input id="account-name" name="name" type="text" required />
          </div>
          <div className="form-field">
            <label htmlFor="account-email">Email</label>
            <input id="account-email" name="email" type="email" required />
          </div>
          <button className="primary-action" type="submit">Create demo account</button>
        </form>
      )}
      {error && <p className="form-error" role="alert">{error}</p>}
    </section>
  )
}
