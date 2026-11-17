import { lazy, Suspense } from 'react'
import { PrototypePage } from '../pages/prototype/PrototypePage'
import { AppShell } from './layout/AppShell'
import { AppProviders } from './AppProviders'

const LibraryPage = lazy(() => import('../pages/library/LibraryPage'))

export function App() {
  const library = /^\/components(?:\/|$)/.test(window.location.pathname)
  return (
    <AppProviders library={library}>
      {library ? (
        <Suspense fallback={<p role="status">Loading component library…</p>}><LibraryPage /></Suspense>
      ) : (
        <AppShell><PrototypePage /></AppShell>
      )}
    </AppProviders>
  )
}
