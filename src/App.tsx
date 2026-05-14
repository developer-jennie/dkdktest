import { useEffect, useMemo, useRef, useState } from 'react'
import { IntroPage } from './pages/IntroPage'
import { QuestionPage } from './pages/QuestionPage'
import { ResultPage } from './pages/ResultPage'
import { TopNav } from './components/TopNav'
import { questions } from './data/questions'
import { computeUserProfile, findMatch } from './logic/result'
import { loadResult, saveResult, type StoredAnswer } from './lib/results'
import type { Choice, ResultMatch } from './types'
import './styles/app.css'

type Stage = 'intro' | 'question' | 'result' | 'loading' | 'error'

const RESULT_QUERY_KEY = 'r'

function readResultIdFromUrl(): string | null {
  if (typeof window === 'undefined') return null
  return new URLSearchParams(window.location.search).get(RESULT_QUERY_KEY)
}

function setResultIdInUrl(id: string | null) {
  if (typeof window === 'undefined') return
  const url = new URL(window.location.href)
  if (id) url.searchParams.set(RESULT_QUERY_KEY, id)
  else url.searchParams.delete(RESULT_QUERY_KEY)
  window.history.replaceState({}, '', url.toString())
}

function App() {
  const [stage, setStage] = useState<Stage>(() =>
    readResultIdFromUrl() ? 'loading' : 'intro',
  )
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Choice[]>([])
  const [loadedMatch, setLoadedMatch] = useState<ResultMatch | null>(null)
  const [resultId, setResultId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const savingRef = useRef(false)

  const computedMatch = useMemo(() => {
    if (stage !== 'result' || loadedMatch) return null
    return findMatch(computeUserProfile(answers))
  }, [stage, answers, loadedMatch])

  const match = loadedMatch ?? computedMatch

  useEffect(() => {
    const id = readResultIdFromUrl()
    if (!id) return
    let cancelled = false
    setStage('loading')
    loadResult(id)
      .then((row) => {
        if (cancelled) return
        if (!row) {
          setError('결과를 찾을 수 없습니다.')
          setStage('error')
          setResultIdInUrl(null)
          return
        }
        setLoadedMatch(row)
        setResultId(id)
        setStage('result')
      })
      .catch((e: unknown) => {
        if (cancelled) return
        console.error(e)
        setError('결과를 불러오지 못했습니다.')
        setStage('error')
      })
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (stage !== 'result') return
    if (loadedMatch) return
    if (!computedMatch) return
    if (savingRef.current) return
    savingRef.current = true

    const stored: StoredAnswer[] = answers.map((choice, i) => ({
      q: questions[i].id,
      c: questions[i].choices.indexOf(choice),
    }))

    saveResult({
      villain: computedMatch.villain,
      user: computedMatch.user,
      answers: stored,
    })
      .then((id) => {
        setResultId(id)
        setResultIdInUrl(id)
      })
      .catch((e: unknown) => {
        console.error('Failed to save result', e)
      })
      .finally(() => {
        savingRef.current = false
      })
  }, [stage, computedMatch, loadedMatch, answers])

  const handleStart = () => {
    setIndex(0)
    setAnswers([])
    setLoadedMatch(null)
    setResultId(null)
    setError(null)
    setResultIdInUrl(null)
    setStage('question')
  }

  const handleAnswer = (choice: Choice) => {
    const next = [...answers, choice]
    setAnswers(next)
    if (index + 1 >= questions.length) {
      setStage('result')
    } else {
      setIndex(index + 1)
    }
  }

  const handleRestart = () => {
    setIndex(0)
    setAnswers([])
    setLoadedMatch(null)
    setResultId(null)
    setError(null)
    setResultIdInUrl(null)
    setStage('intro')
  }

  const handleBack = () => {
    if (stage === 'question') {
      if (index > 0) {
        setIndex(index - 1)
        setAnswers((prev) => prev.slice(0, -1))
      } else {
        handleRestart()
      }
      return
    }
    if (stage === 'result') {
      if (loadedMatch || answers.length === 0) {
        handleRestart()
        return
      }
      setLoadedMatch(null)
      setResultId(null)
      setError(null)
      setResultIdInUrl(null)
      setAnswers((prev) => prev.slice(0, -1))
      setIndex(answers.length - 1)
      setStage('question')
      return
    }
    handleRestart()
  }

  const handleOpenResult = (id: string) => {
    setResultIdInUrl(id)
    setStage('loading')
    setError(null)
    loadResult(id)
      .then((row) => {
        if (!row) {
          setError('결과를 찾을 수 없습니다.')
          setStage('error')
          setResultIdInUrl(null)
          return
        }
        setLoadedMatch(row)
        setResultId(id)
        setStage('result')
      })
      .catch((e: unknown) => {
        console.error(e)
        setError('결과를 불러오지 못했습니다.')
        setStage('error')
      })
  }

  return (
    <main className="app">
      {stage !== 'intro' && (
        <TopNav
          onHome={handleRestart}
          onBack={
            stage === 'question' || stage === 'result' ? handleBack : undefined
          }
        />
      )}
      {stage === 'intro' && (
        <IntroPage onStart={handleStart} onOpenResult={handleOpenResult} />
      )}
      {stage === 'question' && (
        <QuestionPage index={index} onAnswer={handleAnswer} />
      )}
      {stage === 'loading' && (
        <div className="stage">
          <p>결과를 불러오는 중…</p>
        </div>
      )}
      {stage === 'error' && (
        <div className="stage">
          <p>{error ?? '문제가 발생했습니다.'}</p>
        </div>
      )}
      {stage === 'result' && match && (
        <ResultPage
          match={match}
          resultId={resultId}
          onRestart={handleRestart}
        />
      )}
    </main>
  )
}

export default App
