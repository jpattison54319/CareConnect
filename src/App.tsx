import { DemoAccountPanel } from './features/account/DemoAccountPanel'
import { SampleProgramList } from './features/programs/SampleProgramList'

function App() {
  return (
    <>
      <header className="site-header">
        <h1>CareConnect</h1>
      </header>
      <main className="workspace">
        <DemoAccountPanel />
        <SampleProgramList />
      </main>
    </>
  )
}

export default App
