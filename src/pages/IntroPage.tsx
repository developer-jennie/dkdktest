import { useEffect, useState } from 'react'
import { listMyResults, type ResultRow } from '../lib/results'
import { villains } from '../data/villains'

interface Props {
  onStart: () => void
  onOpenResult: (id: string) => void
}

export function IntroPage({ onStart, onOpenResult }: Props) {
  const [history, setHistory] = useState<ResultRow[]>([])

  useEffect(() => {
    let cancelled = false
    listMyResults(5)
      .then((rows) => {
        if (!cancelled) setHistory(rows)
      })
      .catch((e: unknown) => {
        console.error('history load failed', e)
      })
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <section className="stage">
      <p className="eyebrow">Villain Test</p>
      <h1 className="title">내가 드라마 속 악당이라면?</h1>
      <p className="lede">
        {`사랑, 집착, 욕망, 복수 사이에서
당신을 지배하고 있는 악당의 얼굴을 확인하세요.

8개의 장면 끝, 당신만의 악당 archetype이 모습을 드러냅니다.`}
      </p>
      <button className="primary-btn" onClick={onStart}>
        내 악당 유형 확인하기
      </button>

      {history.length > 0 && (
        <>
          <div className="divider" />
          <p className="eyebrow">지난 결과</p>
          <ul className="history-list">
            {history.map((row) => {
              const v = villains.find((x) => x.id === row.villain_id)
              const label = v ? `${v.name} · ${v.archetype}` : row.villain_id
              const date = new Date(row.created_at).toLocaleDateString('ko-KR')
              return (
                <li key={row.id}>
                  <button
                    className="ghost-btn"
                    onClick={() => onOpenResult(row.id)}
                  >
                    {date} — {label}
                  </button>
                </li>
              )
            })}
          </ul>
        </>
      )}
    </section>
  )
}
