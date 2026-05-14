import type { Question, Choice } from '../types'
import styles from './QuestionCard.module.css'

interface Props {
  question: Question
  index: number
  total: number
  onSelect: (choice: Choice) => void
}

const KEYS = ['A', 'B', 'C', 'D']

export function QuestionCard({ question, index, total, onSelect }: Props) {
  const progress = (index + 1) / total

  return (
    <section className={styles.card}>
      <div className={styles.meta}>
        <span className={styles.scene}>
          Scene {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        <span>Villain Test</span>
      </div>

      <div className={styles.progress}>
        <div
          className={styles.progressFill}
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <h2 className={styles.question}>Q. {question.text}</h2>

      <div className={styles.choices}>
        {question.choices.map((choice, i) => (
          <button
            key={i}
            className={styles.choice}
            onClick={() => onSelect(choice)}
          >
            <span className={styles.choiceKey}>{KEYS[i]}</span>
            <span>{choice.text}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
