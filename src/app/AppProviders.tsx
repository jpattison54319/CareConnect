import type { PropsWithChildren } from 'react'
import { ThemeProvider } from '../design-system/theme/ThemeProvider'
import { careConnectTheme } from '../design-system/theme/care-connect-theme'
import { AppContextProvider } from './routing/AppContext'

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <ThemeProvider theme={careConnectTheme}>
      <AppContextProvider>{children}</AppContextProvider>
    </ThemeProvider>
  )
}
