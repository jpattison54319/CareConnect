import type { PropsWithChildren } from 'react'
import { ThemeProvider } from '../design-system/theme/ThemeProvider'
import { careConnectTheme } from '../design-system/theme/care-connect-theme'
import { prototypeTheme } from './prototype-theme'

// The existing account and directory scaffold still uses its provisional surface and layout tokens.
const scaffoldTheme = { ...prototypeTheme, tokens: { ...careConnectTheme.tokens, ...prototypeTheme.tokens } }

export function AppProviders({ children, library = false }: PropsWithChildren<{ library?: boolean }>) {
  return <ThemeProvider theme={library ? careConnectTheme : scaffoldTheme}>{children}</ThemeProvider>
}
