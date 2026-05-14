export interface AxisScore {
  emotion: number
  dominance: number
  behavior: number
  ego: number
}

export interface SubTraits {
  pride: number
  obsession: number
  manipulation: number
  survival: number
  narcissism: number
  desire: number
}

export interface UserProfile {
  axis: AxisScore
  traits: SubTraits
}

export type AxisDelta = Partial<AxisScore>
export type TraitDelta = Partial<SubTraits>

export interface Choice {
  text: string
  scores: AxisDelta
  traits?: TraitDelta
}

export interface Question {
  id: number
  text: string
  choices: Choice[]
}

export interface VillainConstraint {
  axisMin?: Partial<AxisScore>
  axisMax?: Partial<AxisScore>
  traitMin?: Partial<SubTraits>
  traitMax?: Partial<SubTraits>
}

export interface Villain {
  id: string
  name: string
  source: string
  archetype: string
  image?: string
  tagline: string
  description: string
  quote: string
  keywords: string[]
  scores: AxisScore
  traits: SubTraits
  constraints?: VillainConstraint
}

export interface ResultMatch {
  villain: Villain
  distance: number
  user: UserProfile
}
