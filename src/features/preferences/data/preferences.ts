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

export function createPreferences(zipCode = ''): CarePreferences {
  return {
    zipCode,
    radius: 1,
    careKinds: [],
    careStart: '',
    children: [{ id: 'child-1', month: '', year: '' }],
    weeklyBudget: 100,
    schedule: '',
    priorities: {},
  }
}

const preferenceKey = (email: string) => 'careconnect.preferences.' + email.trim().toLowerCase()

export function readPreferences(email: string): CarePreferences | null {
  try {
    const raw = localStorage.getItem(preferenceKey(email))
    if (!raw) return null
    const stored = JSON.parse(raw)
    return Array.isArray(stored?.children) && stored.children.length > 0
      ? { ...createPreferences(), ...stored }
      : null
  } catch {
    return null
  }
}

export function savePreferences(email: string, preferences: CarePreferences) {
  try {
    localStorage.setItem(preferenceKey(email), JSON.stringify(preferences))
  } catch {
    // The completed preferences are also available for this visit.
  }
}
