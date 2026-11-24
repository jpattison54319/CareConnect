import type { TrackingColumnData } from '../components/tracking/tracking-board-types'
import { boardStorageKey } from './board-storage-scope'
import { getProviderById } from './providers'
import { getSavedProviderIds } from './saved-providers-storage'
import { hasInquiry } from './inquiry-storage'

const storageKey = 'careconnect.tracking-board-state'

export const boardColumnsDefinition = [
  { id: 'consideration', label: 'In consideration' },
  { id: 'toured', label: 'Toured' },
  { id: 'rejected', label: 'Rejected' },
  { id: 'final-contenders', label: 'Final Contenders' },
  { id: 'chosen', label: 'Chosen' },
] as const

type StageId = (typeof boardColumnsDefinition)[number]['id']

interface BoardCardState {
  providerId: string
  stage: StageId
  customNote?: string
}

function readBoardStates(email?: string): Record<string, BoardCardState> {
  try {
    const raw = localStorage.getItem(boardStorageKey(storageKey, email))
    const parsed = raw && JSON.parse(raw)
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) return parsed
  } catch {
    // Storage may be disabled in the browser.
  }
  return {}
}

export function moveBoardCard(providerId: string, targetStage: string, email?: string) {
  const stage = boardColumnsDefinition.find(({ id }) => id === targetStage)?.id
  if (!stage || !getSavedProviderIds(email).includes(providerId)) return

  const current = readBoardStates(email)
  current[providerId] = { ...current[providerId], providerId, stage }
  try {
    localStorage.setItem(boardStorageKey(storageKey, email), JSON.stringify(current))
  } catch {
    // Storage may be disabled in the browser.
  }
}

function stageNote(stage: StageId, providerId: string, weeklyTuition?: number) {
  switch (stage) {
    case 'consideration':
      return hasInquiry(providerId) ? 'Request sent ✓' : 'Next: Request information'
    case 'toured':
      return 'Tour completed ✓'
    case 'final-contenders':
      return weeklyTuition === undefined ? 'Top 2 choice' : `Top 2 choice · $${weeklyTuition}/wk`
    case 'chosen':
      return '⭐ Chose Caregiver!'
    case 'rejected':
      return 'Not proceeding'
  }
}

export function buildTrackingBoardColumns(email?: string): TrackingColumnData[] {
  const savedIds = getSavedProviderIds(email)
  const boardStates = readBoardStates(email)

  return boardColumnsDefinition.map((column) => {
    const cards = savedIds
      .filter((id) => (boardStates[id]?.stage ?? 'consideration') === column.id)
      .flatMap((id) => {
        const provider = getProviderById(id)
        if (!provider) return []
        return [{
          id,
          name: provider.shortName || provider.name,
          location: provider.location,
          matchText: `${provider.score}% Match`,
          note: boardStates[id]?.customNote || stageNote(column.id, id, provider.weeklyTuition),
          appearance: column.id === 'chosen' ? 'chosen' as const : undefined,
        }]
      })
    return { ...column, cards }
  })
}
