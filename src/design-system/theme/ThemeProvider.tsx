import type { CSSProperties, PropsWithChildren } from 'react'
import { ThemeContext } from './ThemeContext'
import type { Theme, ThemeTokens } from './theme'
import styles from './ThemeProvider.module.css'
import './fonts.css'

type ThemeProviderProps = PropsWithChildren<{ theme: Theme }>

export function ThemeProvider({ children, theme }: ThemeProviderProps) {
  const style: CSSProperties & ThemeTokens = theme.tokens

  return (
    <ThemeContext value={theme}>
      <div className={styles.root} data-theme={theme.id} style={style}>
        {children}
      </div>
    </ThemeContext>
  )
}
