import type { PropsWithChildren } from 'react'
import styles from './AppShell.module.css'

export function AppShell({ children }: PropsWithChildren) {
  return (
    <>
      <header className={styles.header}>
        <h1 className={styles.title}>CareConnect</h1>
      </header>
      <main>{children}</main>
    </>
  )
}
