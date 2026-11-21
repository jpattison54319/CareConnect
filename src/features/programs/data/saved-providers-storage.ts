const storageKey = 'careconnect.saved-providers'

export function getSavedProviderIds(): string[] {
  try {
    const raw = window.localStorage.getItem(storageKey)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) return [...new Set(parsed.filter((id): id is string => typeof id === 'string'))]
    }
  } catch {
    // ignore local storage errors
  }
  return ['primrose', 'little-oaks']
}

export function saveProviderId(id: string): string[] {
  const current = getSavedProviderIds()
  if (!current.includes(id)) {
    const next = [...current, id]
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next))
    } catch {
      // ignore
    }
    return next
  }
  return current
}

export function removeSavedProviderId(id: string): string[] {
  const current = getSavedProviderIds()
  const next = current.filter((item) => item !== id)
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(next))
  } catch {
    // ignore
  }
  return next
}

export function isProviderSaved(id: string): boolean {
  return getSavedProviderIds().includes(id)
}
