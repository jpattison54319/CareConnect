import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider } from '../../design-system/theme/ThemeProvider'
import { careConnectTheme } from '../../design-system/theme/care-connect-theme'
import '../../styles/reset.css'
import LibraryPage from './LibraryPage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={careConnectTheme}>
      <LibraryPage />
    </ThemeProvider>
  </StrictMode>,
)
