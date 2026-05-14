import styles from './TopNav.module.css'

interface Props {
  onBack?: () => void
  onHome: () => void
  backDisabled?: boolean
}

export function TopNav({ onBack, onHome, backDisabled }: Props) {
  return (
    <nav className={styles.nav}>
      {onBack ? (
        <button
          type="button"
          className={styles.btn}
          onClick={onBack}
          disabled={backDisabled}
        >
          ← 뒤로
        </button>
      ) : (
        <span className={styles.spacer} />
      )}
      <button type="button" className={styles.btn} onClick={onHome}>
        ↺ 처음으로
      </button>
    </nav>
  )
}
