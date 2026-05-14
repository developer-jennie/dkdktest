import { useState } from 'react'
import type { Villain } from '../types'
import { villainImageUrl } from '../lib/villainImage'
import styles from './ResultCard.module.css'

interface Props {
  villain: Villain
}

export function ResultCard({ villain }: Props) {
  const [imageOk, setImageOk] = useState(true)

  return (
    <article className={styles.card}>
      <p className={styles.eyebrow}>당신 안의 악당은</p>

      {imageOk && (
        <div className={styles.portraitWrap}>
          <img
            className={styles.portrait}
            src={villainImageUrl(villain)}
            alt={`${villain.name} (${villain.source})`}
            loading="eager"
            onError={() => setImageOk(false)}
          />
        </div>
      )}

      <h1 className={styles.name}>{villain.name}</h1>
      <p className={styles.source}>{villain.source}</p>
      <p className={styles.archetype}>{villain.archetype}</p>

      <p className={styles.tagline}>{villain.tagline}</p>

      <div className={styles.keywords}>
        {villain.keywords.map((k) => (
          <span key={k} className={styles.keyword}>
            {k}
          </span>
        ))}
      </div>

      <p className={styles.description}>{villain.description}</p>

      <div className={styles.quoteWrap}>
        <p className={styles.quote}>“{villain.quote}”</p>
      </div>
    </article>
  )
}
