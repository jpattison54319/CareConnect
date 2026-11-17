import type { PropsWithChildren } from 'react'
import { ThemeProvider } from '../design-system/theme/ThemeProvider'
import { prototypeTheme } from './prototype-theme'

export function AppProviders({ children }: PropsWithChildren) {
  return <ThemeProvider theme={prototypeTheme}>{children}</ThemeProvider>
}
