import { useContext } from 'react'
import { AppContext } from './app-context'
import type { AppContextValue } from './route-types'

export function useApp(): AppContextValue {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppContextProvider')
  }
  return context
}
