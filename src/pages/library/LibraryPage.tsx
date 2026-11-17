import { lazy, Suspense, type ComponentType } from 'react'
import styles from './LibraryPage.module.css'

const titles = [
  'Theme, text and icons',
  'Buttons, links, tabs and dialogs',
  'Headers, hero and ZIP entry',
  'Text, choice and range fields',
  'Guided preferences',
  'Account and inquiry forms',
  'Results and loading states',
  'Maps, markers and previews',
  'Provider profiles and reviews',
  'Provider comparison',
  'Saved providers and tracking board',
  'Advanced search',
]

const modules = import.meta.glob<{ default: ComponentType }>('./examples/CC*.tsx')
const stories = titles.map((title, index) => {
  const number = 101 + index
  const load = modules[`./examples/CC${number}.tsx`]
  return { id: `CC-${number}`, title, Example: load && lazy(load) }
})

export default function LibraryPage() {
  const id = window.location.pathname.split('/')[2]
  const story = stories.find(item => item.id === id) ?? stories[0]
  const { Example } = story
  const canvasOnly = new URLSearchParams(window.location.search).has('canvas')

  return (
    <>
      {canvasOnly || <nav className={styles.toolbar} aria-label="Component library">
        <label htmlFor="component-story">Component library</label>
        <select id="component-story" value={story.id} onChange={event => window.location.assign(`/components/${event.currentTarget.value}`)}>
          {stories.map(item => <option key={item.id} value={item.id}>{item.id} · {item.title}</option>)}
        </select>
        <a href={`/components/${story.id}?canvas`}>Open example</a>
      </nav>}
      <main className={styles.canvas} aria-label={`${story.id} ${story.title}`}>
        <Suspense fallback={<p role="status">Loading example…</p>}>
          {Example && <Example />}
        </Suspense>
      </main>
    </>
  )
}
