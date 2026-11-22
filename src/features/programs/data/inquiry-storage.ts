const storageKey = 'careconnect.inquiries'
const draftStorageKey = (providerId: string) => 'careconnect.inquiry-draft.' + providerId

export interface StoredInquiry {
  recipientId: string
  name: string
  email: string
  phone: string
  message: string
  sentAt: string
}

export interface InquiryDraft {
  name: string
  email: string
  phone: string
  message: string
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
  window.localStorage.setItem(storageKey, JSON.stringify(next))
}

export function hasInquiry(recipientId: string): boolean {
  return getInquiries().some((i) => i.recipientId === recipientId)
}

export function getInquiryDraft(providerId: string): InquiryDraft | null {
  try {
    const raw = window.sessionStorage.getItem(draftStorageKey(providerId))
    if (raw) {
      const parsed = JSON.parse(raw)
      if (parsed && typeof parsed === 'object') {
        return {
          name: typeof parsed.name === 'string' ? parsed.name : '',
          email: typeof parsed.email === 'string' ? parsed.email : '',
          phone: typeof parsed.phone === 'string' ? parsed.phone : '',
          message: typeof parsed.message === 'string' ? parsed.message : '',
        }
      }
    }
  } catch {
    // ignore
  }
  return null
}

export function saveInquiryDraft(providerId: string, draft: InquiryDraft): void {
  try {
    window.sessionStorage.setItem(draftStorageKey(providerId), JSON.stringify(draft))
  } catch {
    // ignore
  }
}

export function clearInquiryDraft(providerId: string): void {
  try {
    window.sessionStorage.removeItem(draftStorageKey(providerId))
  } catch {
    // ignore
  }
}
