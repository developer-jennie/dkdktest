import type { AxisScore } from '../types'
import styles from './AxisGraph.module.css'

interface Props {
  score: AxisScore
}

const AXES: Array<{
  key: keyof AxisScore
  left: string
  right: string
}> = [
  { key: 'emotion', left: '감정형', right: '계산형' },
  { key: 'dominance', left: '의존형', right: '지배형' },
  { key: 'behavior', left: '행동형', right: '설계형' },
  { key: 'ego', left: '관계형', right: '자기형' },
]

export function AxisGraph({ score }: Props) {
  return (
    <div className={styles.graph}>
      {AXES.map((axis) => {
        const value = score[axis.key]
        return (
          <div key={axis.key} className={styles.row}>
            <span className={styles.left}>{axis.left}</span>
            <div className={styles.track}>
              <span className={styles.mid} />
              <span className={styles.dot} style={{ left: `${value}%` }} />
            </div>
            <span className={styles.right}>{axis.right}</span>
          </div>
        )
      })}
    </div>
  )
}
