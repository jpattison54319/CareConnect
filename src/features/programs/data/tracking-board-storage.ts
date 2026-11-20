import type {
  TrackingCardData,
  TrackingColumnData,
  TrackingDestination,
} from '../components/tracking/tracking-board-types'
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

export type StageId = (typeof boardColumnsDefinition)[number]['id']

export interface BoardCardState {
  providerId: string
  stage: StageId
  customNote?: string
}

const defaultCardStates: Record<string, BoardCardState> = {
  primrose: {
    providerId: 'primrose',
    stage: 'consideration',
  },
  'little-oaks': {
    providerId: 'little-oaks',
    stage: 'consideration',
    customNote: 'Next: Request information',
  },
}

export function readBoardStates(): Record<string, BoardCardState> {
  try {
    const raw = window.localStorage.getItem(storageKey)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (typeof parsed === 'object' && parsed !== null) {
        return { ...defaultCardStates, ...parsed }
      }
    }
  } catch {
    // ignore
  }
  return { ...defaultCardStates }
}

export function saveBoardStates(states: Record<string, BoardCardState>): void {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(states))
  } catch {
    // ignore
  }
}

export function resetBoardStates(): void {
  try {
    window.localStorage.removeItem(storageKey)
  } catch {
    // ignore
  }
}

export function moveBoardCard(providerId: string, targetStage: string): void {
  const current = readBoardStates()
  const validStages = boardColumnsDefinition.map((c) => c.id)
  if (!validStages.includes(targetStage as StageId)) return

  current[providerId] = {
    providerId,
    stage: targetStage as StageId,
    customNote: current[providerId]?.customNote,
  }
  saveBoardStates(current)
}

function getCardTransitions(
  stage: StageId,
  providerId: string
): {
  note: string
  appearance?: 'standard' | 'chosen'
  back?: TrackingDestination
  forward?: TrackingDestination
} {
  const touredCol: TrackingDestination = { id: 'toured', label: 'Toured' }
  const considerationCol: TrackingDestination = { id: 'consideration', label: 'In consideration' }
  const contendersCol: TrackingDestination = { id: 'final-contenders', label: 'Final Contenders' }
  const chosenCol: TrackingDestination = { id: 'chosen', label: 'Chosen' }

  const inquirySent = hasInquiry(providerId)

  switch (stage) {
    case 'consideration':
      return {
        note: inquirySent ? 'Request sent ✓' : 'Next: Request information',
        forward: touredCol,
      }
    case 'toured':
      return {
        note: 'Tour completed ✓',
        back: considerationCol,
        forward: contendersCol,
      }
    case 'final-contenders':
      return {
        note: 'Top 2 choice · $275/wk',
        back: touredCol,
        forward: chosenCol,
      }
    case 'chosen':
      return {
        note: '⭐ Chose Caregiver!',
        appearance: 'chosen',
        back: contendersCol,
      }
    case 'rejected':
      return {
        note: 'Not proceeding',
        back: considerationCol,
      }
  }
}

export function buildTrackingBoardColumns(): TrackingColumnData[] {
  const savedIds = getSavedProviderIds()
  const boardStates = readBoardStates()

  // Ensure all saved providers have a state
  for (const id of savedIds) {
    if (!boardStates[id]) {
      boardStates[id] = { providerId: id, stage: 'consideration' }
    }
  }

  // Ensure primrose and little-oaks have baseline states
  if (!boardStates['primrose']) {
    boardStates['primrose'] = { providerId: 'primrose', stage: 'consideration' }
  }
  if (!boardStates['little-oaks']) {
    boardStates['little-oaks'] = {
      providerId: 'little-oaks',
      stage: 'consideration',
      customNote: 'Next: Request information',
    }
  }

  return boardColumnsDefinition.map((col) => {
    const cards: TrackingCardData[] = Object.values(boardStates)
      .filter((state) => state.stage === col.id)
      .map((state) => {
        const provider = getProviderById(state.providerId)
        const name = provider?.shortName || provider?.name || state.providerId
        const location = provider?.location || 'Canal Winchester, OH'
        const matchText = provider ? `${provider.score}% Match` : undefined
        const transitions = getCardTransitions(state.stage, state.providerId)

        return {
          id: state.providerId,
          name,
          location,
          matchText,
          note: state.customNote || transitions.note,
          appearance: transitions.appearance,
          back: transitions.back,
          forward: transitions.forward,
          reserveMoveSpace:
            state.stage === 'consideration' &&
            Object.values(boardStates).some((s) => s.stage !== 'consideration'),
        }
      })

    return {
      id: col.id,
      label: col.label,
      count: cards.length,
      cards,
    }
  })
}
