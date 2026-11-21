import { createSearchCriteria, searchCriteriaOptions } from '../../features/search/data/search-criteria'
import type {
  SearchCriteriaContext,
  SearchCriteriaValues,
} from '../../features/search/components/criteria/SearchCriteriaForm'

export const criteriaExampleOptions = searchCriteriaOptions

// Captured values for archived Figma frame 344:6107.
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

  return createSearchCriteria()
}
