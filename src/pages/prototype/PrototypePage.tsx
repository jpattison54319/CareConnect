import { DemoAccountPanel } from '../../features/account/components/DemoAccountPanel'
import { SampleProgramList } from '../../features/programs/components/SampleProgramList'
import { samplePrograms } from '../../features/programs/data/sample-programs'
import styles from './PrototypePage.module.css'

export function PrototypePage() {
  return (
    <div className={styles.workspace}>
      <DemoAccountPanel />
      <SampleProgramList programs={samplePrograms} />
    </div>
  )
}
