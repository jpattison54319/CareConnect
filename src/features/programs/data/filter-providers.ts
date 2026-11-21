import type { SearchCriteriaValues } from '../../search/components/criteria/SearchCriteriaForm'
import type { KnownProviderId, Provider } from '../model/provider'

const careTypeNames: Readonly<Record<string, string>> = {
  'daycare-centers': 'Childcare center',
  'in-home-daycare': 'In-home daycare',
  'nanny-recurring-sitter': 'Nanny or recurring sitter',
}

const ageRanges: Readonly<Record<string, readonly [number, number]>> = {
  infant: [0, 18],
  toddler: [18, 36],
  preschool: [36, 60],
}

// Month ranges and earliest openings from the four CC-202 sample profiles.
const criteriaFacts = {
  primrose: { age: [1.5, 60], opensInMonths: 1 },
  'little-oaks': { age: [2, 60], opensInMonths: 0 },
  'ridge-mill': { age: [3, 72], opensInMonths: 3 },
  kiwi: { age: [0, 144], opensInMonths: null },
} as const satisfies Record<KnownProviderId, { age: readonly [number, number]; opensInMonths: number | null }>

function fitsCriteria(provider: Provider, criteria: SearchCriteriaValues): boolean {
  const facts = criteriaFacts[provider.id as KnownProviderId]
  const age = ageRanges[criteria.childAge]
  const opensIn = facts?.opensInMonths
  const tuition = Number(criteria.weeklyTuition.trim().replace(/^\$/, ''))
  const careType = careTypeNames[criteria.careType]

  if (criteria.distance && provider.miles > Number(criteria.distance)) return false
  if (criteria.weeklyTuition && Number.isFinite(tuition) && provider.weeklyTuition > tuition) return false
  if (careType && careType !== provider.careType) return false
  if (age && (!facts || facts.age[0] >= age[1] || facts.age[1] < age[0])) return false
  if (criteria.careStart === 'now' && opensIn !== 0) return false
  if (criteria.careStart === '1-2-months' && (opensIn == null || opensIn > 2)) return false
  if (criteria.schedule === 'part-time' && !/part-time|drop-in/i.test(provider.schedule)) return false
  if (criteria.schedule === 'weekends' && !provider.week.some(({ day, hours }) =>
    (day === 'Saturday' || day === 'Sunday') && hours !== 'Closed',
  )) return false
  if (criteria.schedule === 'weekdays' && provider.week.filter(({ day, hours }) =>
    day !== 'Saturday' && day !== 'Sunday' && hours !== 'Closed',
  ).length !== 5) return false
  return true
}

export function filterProviders(providers: readonly Provider[], criteria: SearchCriteriaValues): Provider[] {
  return providers.filter((provider) => fitsCriteria(provider, criteria))
}
