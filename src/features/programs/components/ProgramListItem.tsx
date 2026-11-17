import type { CareProgram } from '../model/program'
import styles from './ProgramListItem.module.css'

interface ProgramListItemProps {
  program: CareProgram
}

export function ProgramListItem({ program }: ProgramListItemProps) {
  return (
    <li className={styles.row}>
      <div className={styles.summary}>
        <span className={styles.name}>{program.name}</span>
        <span className={styles.secondaryText}>{program.type}</span>
      </div>
      <span className={styles.secondaryText}>{program.city}, {program.county} County</span>
    </li>
  )
}
