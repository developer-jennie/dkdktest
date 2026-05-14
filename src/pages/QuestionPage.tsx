import { QuestionCard } from '../components/QuestionCard'
import { questions } from '../data/questions'
import type { Choice } from '../types'

interface Props {
  index: number
  onAnswer: (choice: Choice) => void
}

export function QuestionPage({ index, onAnswer }: Props) {
  const question = questions[index]

  return (
    <div className="stage">
      <QuestionCard
        question={question}
        index={index}
        total={questions.length}
        onSelect={onAnswer}
      />
    </div>
  )
}
