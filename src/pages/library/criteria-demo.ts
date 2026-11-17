import type {
  SearchCriteriaContext,
  SearchCriteriaOptions,
  SearchCriteriaValues,
} from '../../features/search/components/criteria/SearchCriteriaForm'

// Includes the captured values from archived Figma frame 344:6107. Additional choices exercise the controls.
export const criteriaExampleOptions = {
  distance: [
    { value: '5', label: 'Within 5 miles' },
    { value: '10', label: 'Within 10 miles' },
    { value: '20', label: 'Within 20 miles' },
  ],
  childAge: [
    { value: 'infant', label: 'Infant · under 18 months' },
    { value: 'toddler', label: 'Toddler · 18 months to 3 years' },
    { value: 'preschool', label: 'Preschool · 3 to 5 years' },
  ],
  careStart: [
    { value: 'now', label: 'As soon as possible' },
    { value: '1-2-months', label: 'Within 1–2 months' },
    { value: 'flexible', label: 'Flexible' },
  ],
  careType: [
    { value: 'any', label: 'Any type' },
    { value: 'daycare-centers', label: 'Daycare Centers' },
    { value: 'in-home-daycare', label: 'In-Home Daycare' },
    { value: 'nanny-recurring-sitter', label: 'Nanny or Recurring Sitter' },
  ],
  schedule: [
    { value: 'weekdays', label: 'Monday–Friday' },
    { value: 'weekends', label: 'Weekends' },
    { value: 'part-time', label: 'Part-time (3 or fewer days)' },
  ],
} as const satisfies SearchCriteriaOptions

export function createCriteriaExampleValues(context: SearchCriteriaContext = 'guest'): SearchCriteriaValues {
  if (context === 'archived') {
    return {
      zipCode: '44060',
      distance: '10',
      childAge: 'infant',
      careStart: '1-2-months',
      careType: 'any',
      schedule: 'weekdays',
      weeklyTuition: '$350',
    }
  }

  return { zipCode: '', distance: '', childAge: '', careStart: '', careType: '', schedule: '', weeklyTuition: '' }
}
