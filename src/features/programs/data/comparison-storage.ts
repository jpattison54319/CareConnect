const storageKey = 'careconnect.comparison-providers'

const defaultSelection = ['primrose', 'little-oaks', 'ridge-mill']

export const MAX_COMPARISON_LIMIT = 4

export function getComparisonProviderIds(): string[] {
  try {
    const raw = window.localStorage.getItem(storageKey)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) return [...new Set(parsed.filter((id): id is string => typeof id === 'string'))]
    }
  } catch {
    // ignore local storage errors
  }
  return [...defaultSelection]
}

export function saveComparisonProviderIds(ids: string[]): void {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(ids))
  } catch {
    // ignore
  }
}

export function addComparisonProviderId(id: string): string[] {
  const current = getComparisonProviderIds()
  if (!current.includes(id)) {
    if (current.length >= MAX_COMPARISON_LIMIT) {
      return current
    }
    const next = [...current, id]
    saveComparisonProviderIds(next)
    return next
  }
  return current
}

export function removeComparisonProviderId(id: string): string[] {
  const current = getComparisonProviderIds()
  const next = current.filter((item) => item !== id)
  saveComparisonProviderIds(next)
  return next
}

export function toggleComparisonProviderId(id: string): string[] {
  const current = getComparisonProviderIds()
  if (current.includes(id)) {
    return removeComparisonProviderId(id)
  }
  return addComparisonProviderId(id)
}

export function isProviderCompared(id: string): boolean {
  return getComparisonProviderIds().includes(id)
}
