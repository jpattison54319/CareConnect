import { lazy, Suspense, useEffect } from 'react'
import styles from './LibraryPage.module.css'

const stories = [
  { id: 'CC-101', title: 'Theme, text and icons', Example: lazy(() => import('./examples/CC101')) },
  { id: 'CC-102', title: 'Buttons, links, tabs and dialogs', Example: lazy(() => import('./examples/CC102')) },
  { id: 'CC-103', title: 'Headers, hero and ZIP entry', Example: lazy(() => import('./examples/CC103')) },
  { id: 'CC-104', title: 'Text, choice and range fields', Example: lazy(() => import('./examples/CC104')) },
  { id: 'CC-105', title: 'Guided preferences', Example: lazy(() => import('./examples/CC105')) },
  { id: 'CC-106', title: 'Account and inquiry forms', Example: lazy(() => import('./examples/CC106')) },
  { id: 'CC-107', title: 'Results and loading states', Example: lazy(() => import('./examples/CC107')) },
  { id: 'CC-108', title: 'Maps, markers and previews', Example: lazy(() => import('./examples/CC108')) },
  { id: 'CC-109', title: 'Provider profiles and reviews', Example: lazy(() => import('./examples/CC109')) },
  { id: 'CC-110', title: 'Provider comparison', Example: lazy(() => import('./examples/CC110')) },
  { id: 'CC-111', title: 'Saved providers and tracking board', Example: lazy(() => import('./examples/CC111')) },
  { id: 'CC-112', title: 'Advanced search', Example: lazy(() => import('./examples/CC112')) },
]

export default function LibraryPage() {
  const id = window.location.pathname.split('/')[2] || 'CC-101'
  const story = stories.find(item => item.id === id)
  const canvasOnly = new URLSearchParams(window.location.search).has('canvas')

  useEffect(() => {
    document.title = story ? `${story.id} · ${story.title} | CareConnect` : 'Component story | CareConnect'
  }, [story])

  if (!story) {
    return <main><h1>Component story not found</h1><a href="/components">Browse the component library</a></main>
  }

  const { Example } = story
  return (
    <>
      {!canvasOnly && (
        <nav className={styles.toolbar} aria-label="Component library">
          <label htmlFor="component-story">Component library</label>
          <select id="component-story" value={story.id} onChange={event => window.location.assign(`/components/${event.currentTarget.value}`)}>
            {stories.map(item => <option key={item.id} value={item.id}>{item.id} · {item.title}</option>)}
          </select>
          <a href={`/components/${story.id}?canvas`}>Open example</a>
        </nav>
      )}
      <main className={styles.canvas} aria-label={`${story.id} ${story.title}`}>
        <Suspense fallback={<p role="status">Loading example…</p>}>
          <Example />
        </Suspense>
      </main>
    </>
  )
}
