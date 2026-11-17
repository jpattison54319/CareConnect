const storageKey = 'careconnect.demo-account'

export interface DemoAccount {
  name: string
  email: string
}

export function readDemoAccount(): DemoAccount | null {
  try {
    const storedAccount = window.localStorage.getItem(storageKey)
    if (storedAccount === null) return null

    const account = JSON.parse(storedAccount) as Partial<DemoAccount> | null
    if (typeof account?.name === 'string' && typeof account.email === 'string') {
      const name = account.name.trim()
      const email = account.email.trim()
      if (name && email) return { name, email }
    }
  } catch {
    // Ignore malformed data or unavailable browser storage.
  }

  return null
}

export function saveDemoAccount(account: DemoAccount) {
  window.localStorage.setItem(storageKey, JSON.stringify(account))
}

export function clearDemoAccount() {
  window.localStorage.removeItem(storageKey)
}
