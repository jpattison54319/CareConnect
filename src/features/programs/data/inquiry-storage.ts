const storageKey = 'careconnect.inquiries'

export interface StoredInquiry {
  recipientId: string
  name: string
  email: string
  phone: string
  message: string
  sentAt: string
}

export function getInquiries(): StoredInquiry[] {
  try {
    const raw = window.localStorage.getItem(storageKey)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) return parsed
    }
  } catch {
    // ignore
  }
  return []
}

export function saveInquiry(inquiry: StoredInquiry): void {
  const current = getInquiries()
  const next = [inquiry, ...current.filter((i) => i.recipientId !== inquiry.recipientId)]
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(next))
  } catch {
    // ignore
  }
}

export function hasInquiry(recipientId: string): boolean {
  return getInquiries().some((i) => i.recipientId === recipientId)
}
