import { readDemoAccount, type DemoAccount } from './demo-account-storage'

const sessionKey = 'careconnect.demo-session'

export function readAccountSession(): DemoAccount | null {
  try {
    const raw = localStorage.getItem(sessionKey)
    // The original prototype stored only the profile. Preserve that signed-in state.
    if (raw === null) return readDemoAccount()
    if (!raw) return null
    const account = JSON.parse(raw)
    return typeof account?.name === 'string' && typeof account.email === 'string'
      ? { name: account.name, email: account.email } : null
  } catch {
    return null
  }
}

export function writeAccountSession(account: DemoAccount | null) {
  localStorage.setItem(sessionKey, account ? JSON.stringify(account) : '')
}
