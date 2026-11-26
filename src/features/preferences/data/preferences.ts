import type { ChildBirthDate } from '../components/ChildBirthDateRow'
import type { PriorityRatings } from '../components/PriorityRatingGroup'
import type { BudgetValue } from '../../search/components/controls/BudgetSlider'

export interface CarePreferences {
  zipCode: string
  radius: number
  careKinds: string[]
  careStart: string
  children: ChildBirthDate[]
  weeklyBudget: BudgetValue
  schedule: string
  priorities: PriorityRatings
}

export function isValidTravelZipCode(zipCode: string): boolean {
  return /^[0-9]{5}$/.test(zipCode)
}

export function createPreferences(zipCode = ''): CarePreferences {
  return {
    zipCode,
    radius: 1,
    careKinds: [],
    careStart: 'Right now',
    children: [{ id: 'child-1', month: '', year: '' }],
    weeklyBudget: 100,
    schedule: '',
    priorities: {},
  }
}

const localPreferenceKey = 'careconnect.preferences.local'

export function readPreferences(legacyEmail?: string): CarePreferences | null {
  try {
    const legacyKey = legacyEmail && 'careconnect.preferences.' + legacyEmail.trim().toLowerCase()
    const raw = localStorage.getItem(localPreferenceKey) ?? (legacyKey ? localStorage.getItem(legacyKey) : null)
    if (!raw) return null
    const stored = JSON.parse(raw)
    return Array.isArray(stored?.children) && stored.children.length > 0
      ? { ...createPreferences(), ...stored, careStart: stored.careStart || 'Right now' }
      : null
  } catch {
    return null
  }
}

export function savePreferences(preferences: CarePreferences) {
  try {
    localStorage.setItem(localPreferenceKey, JSON.stringify(preferences))
  } catch {
    // Retain the completed preferences for this visit if browser storage is unavailable.
  }
}
