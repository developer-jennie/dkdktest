import { useMemo, useRef, useState } from 'react'
import { AxisGraph } from '../components/AxisGraph'
import { ResultCard } from '../components/ResultCard'
import type { ResultMatch } from '../types'

interface Props {
  match: ResultMatch
  resultId: string | null
  onRestart: () => void
}

function buildShareUrl(id: string | null): string {
  if (typeof window === 'undefined') return ''
  if (!id) return window.location.href
  const url = new URL(window.location.href)
  url.searchParams.set('r', id)
  return url.toString()
}

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}

export function ResultPage({ match, resultId, onRestart }: Props) {
  const shareUrl = useMemo(() => buildShareUrl(resultId), [resultId])
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>(
    'idle',
  )
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const handleCopy = async () => {
    if (resetTimer.current) clearTimeout(resetTimer.current)
    const ok = await copyToClipboard(shareUrl)
    setCopyState(ok ? 'copied' : 'failed')
    resetTimer.current = setTimeout(() => setCopyState('idle'), 2000)
  }

  const label =
    copyState === 'copied'
      ? '복사됨'
      : copyState === 'failed'
        ? '복사 실패'
        : '링크 복사하기'

  return (
    <div className="stage">
      <ResultCard villain={match.villain} />
      <div className="divider" />
      <AxisGraph score={match.user.axis} />
      <div className="divider" />
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <button className="primary-btn" onClick={handleCopy}>
          {label}
        </button>
        <button className="ghost-btn" onClick={onRestart}>
          다시 테스트하기
        </button>
      </div>
    </div>
  )
}
