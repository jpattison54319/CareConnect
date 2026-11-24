import { boardStorageKey } from './board-storage-scope'

const storageKey = 'careconnect.saved-providers'

export function getSavedProviderIds(email?: string): string[] {
  try {
    const raw = window.localStorage.getItem(boardStorageKey(storageKey, email))
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) return [...new Set(parsed.filter((id): id is string => typeof id === 'string'))]
    }
  } catch {
    // ignore local storage errors
  }
  return []
}

export function saveProviderId(id: string, email?: string): string[] {
  const current = getSavedProviderIds(email)
  if (!current.includes(id)) {
    const next = [...current, id]
    try {
      window.localStorage.setItem(boardStorageKey(storageKey, email), JSON.stringify(next))
    } catch {
      // ignore
    }
    return next
  }
  return current
}

export function removeSavedProviderId(id: string, email?: string): string[] {
  const current = getSavedProviderIds(email)
  const next = current.filter((item) => item !== id)
  try {
    window.localStorage.setItem(boardStorageKey(storageKey, email), JSON.stringify(next))
  } catch {
    // ignore
  }
  return next
}

export function isProviderSaved(id: string, email?: string): boolean {
  return getSavedProviderIds(email).includes(id)
}
