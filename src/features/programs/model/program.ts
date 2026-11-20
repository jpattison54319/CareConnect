export type ProgramType =
  | 'Child care center'
  | 'Family child care home (Type A)'
  | 'Family child care home (Type B)'
  | 'School-based preschool'
  | 'School-age child care'
  | 'Day camp'
  | 'In-home aide'

export interface CareProgram {
  id: string
  name: string
  city: string
  county: string
  type: ProgramType
  qualityRating: 'Bronze' | 'Silver' | 'Gold' | null
  acceptsPubliclyFundedChildCare: boolean
}

export type {
  Provider,
  KnownProviderId,
  ProviderContactInfo,
} from './provider'
