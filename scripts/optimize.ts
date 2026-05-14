import { questions } from '../src/data/questions'
import { villains } from '../src/data/villains'
import { computeUserProfile, findMatch } from '../src/logic/result'
import type { AxisScore, Choice, SubTraits, Villain } from '../src/types'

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

function* product<T>(arrs: T[][]): Generator<T[]> {
  if (arrs.length === 0) {
    yield []
    return
  }
  const [first, ...rest] = arrs
  for (const item of first) {
    for (const sub of product(rest)) {
      yield [item, ...sub]
    }
  }
}

const choiceLists: Choice[][] = questions.map((q) => q.choices)
const allCombos: Choice[][] = []
for (const combo of product(choiceLists)) allCombos.push(combo)

function distribution(): Record<string, number> {
  const counts = Object.fromEntries(villains.map((v) => [v.id, 0]))
  for (const combo of allCombos) {
    const profile = computeUserProfile(combo)
    const { villain } = findMatch(profile)
    counts[villain.id]++
  }
  return counts
}

function variance(counts: Record<string, number>): number {
  const values = Object.values(counts)
  const mean = values.reduce((a, b) => a + b, 0) / values.length
  return values.reduce((s, v) => s + (v - mean) ** 2, 0) / values.length
}

type ConstraintKnob = {
  kind: 'constraint'
  villain: Villain
  bucket: 'axisMin' | 'axisMax' | 'traitMin' | 'traitMax'
  key: string
  min: number
  max: number
}

type AxisKnob = {
  kind: 'axis'
  villain: Villain
  key: keyof AxisScore
  base: number
  min: number
  max: number
}

type Knob = ConstraintKnob | AxisKnob

function collectKnobs(): Knob[] {
  const knobs: Knob[] = []
  for (const v of villains) {
    const c = v.constraints
    if (c) {
      const add = (bucket: ConstraintKnob['bucket'], keys: string[]) => {
        const obj = (c as Record<string, Record<string, number> | undefined>)[
          bucket
        ]
        if (!obj) return
        for (const k of keys) {
          if (obj[k] !== undefined) {
            knobs.push({
              kind: 'constraint',
              villain: v,
              bucket,
              key: k,
              min: 15,
              max: 99,
            })
          }
        }
      }
      add('axisMin', AXIS_KEYS as string[])
      add('axisMax', AXIS_KEYS as string[])
      add('traitMin', TRAIT_KEYS as string[])
      add('traitMax', TRAIT_KEYS as string[])
    }
    for (const key of AXIS_KEYS) {
      const base = v.scores[key]
      knobs.push({
        kind: 'axis',
        villain: v,
        key,
        base,
        min: Math.max(0, base - 8),
        max: Math.min(100, base + 8),
      })
    }
  }
  return knobs
}

function getKnob(k: Knob): number {
  if (k.kind === 'constraint') {
    const obj = (k.villain.constraints as Record<string, Record<string, number>>)[
      k.bucket
    ]
    return obj[k.key]
  }
  return k.villain.scores[k.key]
}

function setKnob(k: Knob, value: number) {
  const clamped = Math.max(k.min, Math.min(k.max, value))
  if (k.kind === 'constraint') {
    const obj = (k.villain.constraints as Record<string, Record<string, number>>)[
      k.bucket
    ]
    obj[k.key] = clamped
  } else {
    k.villain.scores[k.key] = clamped
  }
}

const knobs = collectKnobs()

function hillClimb(maxIters: number, deltas: number[]): number {
  let best = variance(distribution())
  for (let iter = 0; iter < maxIters; iter++) {
    let improved = false
    for (const knob of knobs) {
      const original = getKnob(knob)
      for (const delta of deltas) {
        setKnob(knob, original + delta)
        const v = variance(distribution())
        if (v < best - 1) {
          best = v
          improved = true
          break
        }
        setKnob(knob, original)
      }
    }
    if (!improved) break
  }
  return best
}

console.log('Initial variance:', variance(distribution()).toFixed(0))
const coarse = hillClimb(40, [-6, 6, -3, 3])
console.log('After coarse pass:', coarse.toFixed(0))
const fine = hillClimb(60, [-2, 2, -1, 1])
console.log('After fine pass:', fine.toFixed(0))

const final = distribution()
const total = Object.values(final).reduce((a, b) => a + b, 0)
console.log('\nFinal distribution:')
const rows = villains
  .map((v) => ({ name: v.name, count: final[v.id] }))
  .sort((a, b) => b.count - a.count)
for (const r of rows) {
  console.log(
    `${r.name.padEnd(6, '　')} ${String(r.count).padStart(5)}  ${((r.count / total) * 100).toFixed(1)}%`,
  )
}

console.log('\nTuned axis scores:')
for (const v of villains) {
  console.log(`${v.name}:`, JSON.stringify(v.scores))
}
console.log('\nTuned constraints:')
for (const v of villains) {
  console.log(`${v.name}:`, JSON.stringify(v.constraints))
}
