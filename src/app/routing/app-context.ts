import { createContext } from 'react'
import type { AppContextValue } from './route-types'

export const AppContext = createContext<AppContextValue | null>(null)
