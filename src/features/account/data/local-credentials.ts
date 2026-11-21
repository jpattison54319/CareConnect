import { readDemoAccount, type DemoAccount } from './demo-account-storage'

type LocalCredential = DemoAccount & { salt: string; verifier: string }
const credentialKey = (email: string) => 'careconnect.demo-credential.' + email

const normalizedEmail = (email: string) => email.trim().toLowerCase()
const hex = (bytes: Uint8Array) => Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('')

async function deriveVerifier(password: string, salt: string) {
  const encoder = new TextEncoder()
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits({
    name: 'PBKDF2',
    salt: encoder.encode(salt),
    iterations: 600_000,
    hash: 'SHA-256',
  }, key, 256)
  return hex(new Uint8Array(bits))
}

function readCredential(email: string): LocalCredential | null {
  const raw = localStorage.getItem(credentialKey(email))
  if (!raw) return null
  try {
    const credential = JSON.parse(raw)
    return typeof credential?.name === 'string' && credential.email === email
      && typeof credential.salt === 'string' && typeof credential.verifier === 'string'
      ? credential : null
  } catch {
    return null
  }
}

export async function registerLocalAccount(emailInput: string, password: string, signal: AbortSignal): Promise<DemoAccount | null> {
  const email = normalizedEmail(emailInput)
  if (readCredential(email)) return null
  const stored = readDemoAccount()
  const account: DemoAccount = {
    email,
    name: stored && normalizedEmail(stored.email) === email ? stored.name : email.split('@')[0],
  }
  const salt = hex(crypto.getRandomValues(new Uint8Array(16)))
  const verifier = await deriveVerifier(password, salt)
  if (readCredential(email)) return null
  signal.throwIfAborted()
  localStorage.setItem(credentialKey(email), JSON.stringify({ ...account, salt, verifier }))
  return account
}

export async function authenticateLocalAccount(emailInput: string, password: string): Promise<DemoAccount | null> {
  const email = normalizedEmail(emailInput)
  const credential = readCredential(email)
  if (!credential || await deriveVerifier(password, credential.salt) !== credential.verifier) return null
  return { email, name: credential.name }
}
