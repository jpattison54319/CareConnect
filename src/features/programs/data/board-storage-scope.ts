import { readAccountSession } from '../../account/data/account-session'

const legacyOwnerKey = 'careconnect.board-legacy-owner'

export function claimLegacyBoard(owner: string) {
  try {
    if (localStorage.getItem(legacyOwnerKey) === null) {
      localStorage.setItem(legacyOwnerKey, owner)
    }
  } catch {
    // Storage may be disabled in the browser.
  }
}

export function boardStorageKey(base: string, email?: string) {
  const owner = email?.trim().toLowerCase() ?? 'guest'
  const legacyOwner = localStorage.getItem(legacyOwnerKey) ?? readAccountSession()?.email.trim().toLowerCase() ?? 'guest'
  return legacyOwner === owner
    ? base
    : `${base}:${owner}`
}
