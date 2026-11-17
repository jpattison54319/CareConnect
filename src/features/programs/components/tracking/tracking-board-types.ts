export type TrackingDestination = {
  id: string
  label: string
}

export type TrackingCardData = {
  id: string
  name: string
  location: string
  matchText?: string
  note: string
  appearance?: 'standard' | 'chosen'
  back?: TrackingDestination
  forward?: TrackingDestination
  reserveMoveSpace?: boolean
}

export type TrackingColumnData = {
  id: string
  label: string
  count?: number
  cards: readonly TrackingCardData[]
}
