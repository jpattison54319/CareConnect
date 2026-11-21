import type { SearchCriteriaField, SearchCriteriaOptions, SearchCriteriaValues } from '../components/criteria/SearchCriteriaForm'
import type { AppliedFilter } from '../../programs/components/results/ResultsToolbar'

export const searchCriteriaOptions = {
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

export function createSearchCriteria(zipCode = ''): SearchCriteriaValues {
  return { zipCode, distance: '', childAge: '', careStart: '', careType: '', schedule: '', weeklyTuition: '' }
}

function optionLabel(field: keyof SearchCriteriaOptions, value: string): string {
  return searchCriteriaOptions[field].find((option) => option.value === value)?.label ?? value
}

export function describeCriteria(criteria: SearchCriteriaValues): AppliedFilter[] {
  const labels: Record<SearchCriteriaField, string> = {
    zipCode: criteria.zipCode ? 'ZIP ' + criteria.zipCode : '',
    distance: optionLabel('distance', criteria.distance),
    childAge: optionLabel('childAge', criteria.childAge),
    careStart: optionLabel('careStart', criteria.careStart),
    careType: criteria.careType === 'any' ? '' : optionLabel('careType', criteria.careType),
    schedule: optionLabel('schedule', criteria.schedule),
    weeklyTuition: criteria.weeklyTuition ? 'Up to $' + criteria.weeklyTuition.replace(/^\$/, '') + '/week' : '',
  }
  return Object.entries(labels).flatMap(([id, label]) => label ? [{ id, label }] : [])
}
