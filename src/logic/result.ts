import type {
  AxisScore,
  Choice,
  ResultMatch,
  SubTraits,
  UserProfile,
  Villain,
} from '../types'
import { villains } from '../data/villains'

const AXIS_BASELINE = 50
const TRAIT_BASELINE = 50
const SCORE_MIN = 0
const SCORE_MAX = 100

const AXIS_WEIGHT = 0.4
const TRAIT_WEIGHT = 0.6

const SOFT_PENALTY = 18
const HARD_PENALTY = 50

const AXIS_KEYS: (keyof AxisScore)[] = [
  'emotion',
  'dominance',
  'behavior',
  'ego',
]

const TRAIT_KEYS: (keyof SubTraits)[] = [
  'pride',
  'obsession',
  'manipulation',
  'survival',
  'narcissism',
  'desire',
]

const clamp = (n: number) => Math.max(SCORE_MIN, Math.min(SCORE_MAX, n))

function emptyAxis(): AxisScore {
  return { emotion: 0, dominance: 0, behavior: 0, ego: 0 }
}

function emptyTraits(): SubTraits {
  return {
    pride: 0,
    obsession: 0,
    manipulation: 0,
    survival: 0,
    narcissism: 0,
    desire: 0,
  }
}

export function computeUserProfile(selections: Choice[]): UserProfile {
  const axisSum = emptyAxis()
  const traitSum = emptyTraits()

  for (const choice of selections) {
    for (const key of AXIS_KEYS) {
      axisSum[key] += choice.scores[key] ?? 0
    }
    if (choice.traits) {
      for (const key of TRAIT_KEYS) {
        traitSum[key] += choice.traits[key] ?? 0
      }
    }
  }

  return {
    axis: normalizeAxis(axisSum),
    traits: normalizeTraits(traitSum, selections.length),
  }
}

function normalizeAxis(raw: AxisScore): AxisScore {
  const result = emptyAxis()
  for (const key of AXIS_KEYS) {
    result[key] = clamp(AXIS_BASELINE + raw[key])
  }
  return result
}

function normalizeTraits(raw: SubTraits, questionCount: number): SubTraits {
  const span = Math.max(1, questionCount) * 30
  const result = emptyTraits()
  for (const key of TRAIT_KEYS) {
    const ratio = raw[key] / span
    result[key] = clamp(TRAIT_BASELINE + ratio * 50)
  }
  return result
}

function avgAbs<K extends string>(
  a: Record<K, number>,
  b: Record<K, number>,
  keys: K[],
): number {
  let sum = 0
  for (const k of keys) sum += Math.abs(a[k] - b[k])
  return sum / keys.length
}

function axisDistance(a: AxisScore, b: AxisScore): number {
  return avgAbs(a, b, AXIS_KEYS)
}

function traitDistance(a: SubTraits, b: SubTraits): number {
  return avgAbs(a, b, TRAIT_KEYS)
}

function constraintPenalty(user: UserProfile, villain: Villain): number {
  const c = villain.constraints
  if (!c) return 0

  let penalty = 0

  const checkAxisMin = (
    bounds: Partial<AxisScore> | undefined,
    score: AxisScore,
  ) => {
    if (!bounds) return
    for (const key of AXIS_KEYS) {
      const min = bounds[key]
      if (min !== undefined && score[key] < min) {
        const gap = min - score[key]
        penalty += gap >= 15 ? HARD_PENALTY : SOFT_PENALTY
      }
    }
  }

  const checkAxisMax = (
    bounds: Partial<AxisScore> | undefined,
    score: AxisScore,
  ) => {
    if (!bounds) return
    for (const key of AXIS_KEYS) {
      const max = bounds[key]
      if (max !== undefined && score[key] > max) {
        const gap = score[key] - max
        penalty += gap >= 15 ? HARD_PENALTY : SOFT_PENALTY
      }
    }
  }

  const checkTraitMin = (
    bounds: Partial<SubTraits> | undefined,
    score: SubTraits,
  ) => {
    if (!bounds) return
    for (const key of TRAIT_KEYS) {
      const min = bounds[key]
      if (min !== undefined && score[key] < min) {
        const gap = min - score[key]
        penalty += gap >= 15 ? HARD_PENALTY : SOFT_PENALTY
      }
    }
  }

  const checkTraitMax = (
    bounds: Partial<SubTraits> | undefined,
    score: SubTraits,
  ) => {
    if (!bounds) return
    for (const key of TRAIT_KEYS) {
      const max = bounds[key]
      if (max !== undefined && score[key] > max) {
        const gap = score[key] - max
        penalty += gap >= 15 ? HARD_PENALTY : SOFT_PENALTY
      }
    }
  }

  checkAxisMin(c.axisMin, user.axis)
  checkAxisMax(c.axisMax, user.axis)
  checkTraitMin(c.traitMin, user.traits)
  checkTraitMax(c.traitMax, user.traits)

  return penalty
}

export function scoreVillain(user: UserProfile, villain: Villain): number {
  const axis = axisDistance(user.axis, villain.scores)
  const trait = traitDistance(user.traits, villain.traits)
  const penalty = constraintPenalty(user, villain)
  return axis * AXIS_WEIGHT + trait * TRAIT_WEIGHT + penalty
}

export function findMatch(user: UserProfile): ResultMatch {
  const ranked = villains
    .map<{ villain: Villain; distance: number }>((villain) => ({
      villain,
      distance: scoreVillain(user, villain),
    }))
    .sort((a, b) => a.distance - b.distance)

  return { ...ranked[0], user }
}
