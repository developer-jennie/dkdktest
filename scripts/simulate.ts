import { questions } from '../src/data/questions'
import { villains } from '../src/data/villains'
import { computeUserProfile, findMatch } from '../src/logic/result'
import type { Choice } from '../src/types'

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
const counts = new Map<string, number>(villains.map((v) => [v.id, 0]))

let total = 0
for (const combo of product(choiceLists)) {
  const profile = computeUserProfile(combo)
  const { villain } = findMatch(profile)
  counts.set(villain.id, (counts.get(villain.id) ?? 0) + 1)
  total++
}

const rows = villains
  .map((v) => ({
    id: v.id,
    name: v.name,
    count: counts.get(v.id) ?? 0,
  }))
  .sort((a, b) => b.count - a.count)

console.log(`Total combos: ${total}`)
console.log(
  rows
    .map(
      (r) =>
        `${r.name.padEnd(6, '　')} ${String(r.count).padStart(5)}  ${((r.count / total) * 100).toFixed(1)}%`,
    )
    .join('\n'),
)
