import blockA from './assets/cradle-block-a.svg'
import blockB from './assets/cradle-block-b.svg'
import blockC from './assets/cradle-block-c.svg'
import styles from './ABCNewtonCradle.module.css'

const art = `${import.meta.env.BASE_URL}assets/loading/`
const blocks = { a: blockA, b: blockB, c: blockC }

export function ABCNewtonCradle({ className = '' }: { className?: string }) {
  return (
    <div className={`${styles.cradle} ${className}`} aria-hidden="true">
      <img className={styles.base} src={`${art}cradle-base.svg`} alt="" width={600} height={460} />
      {(['a', 'b', 'c'] as const).map(letter => (
        <div key={letter} data-pendulum={letter} className={`${styles.pendulum} ${styles[letter]}`}>
          <span className={styles.string} />
          <img className={styles.cube} src={blocks[letter]} alt="" width={70} height={68} />
          <span className={styles.letter}>{letter.toUpperCase()}</span>
        </div>
      ))}
    </div>
  )
}
