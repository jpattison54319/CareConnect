import type { CareProgram } from '../model/program'
import { ProgramListItem } from './ProgramListItem'
import styles from './SampleProgramList.module.css'

interface SampleProgramListProps {
  programs: readonly CareProgram[]
}

export function SampleProgramList({ programs }: SampleProgramListProps) {
  return (
    <section aria-labelledby="programs-heading">
      <div className={styles.header}>
        <h2 className={styles.heading} id="programs-heading">Sample Ohio child care programs</h2>
        <span className={styles.count}>{programs.length} programs</span>
      </div>
      <ul className={styles.list} role="list">
        {programs.map((program) => (
          <ProgramListItem key={program.id} program={program} />
        ))}
      </ul>
    </section>
  )
}
