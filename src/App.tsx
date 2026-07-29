import { BrowserRouter } from 'react-router-dom'
import { LanguageProvider } from './i18n/LanguageContext'
import { ThemeProvider } from './i18n/ThemeContext'
import { LocalizedRoutes } from './components/LocalizedRoutes'

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <ThemeProvider>
          <LocalizedRoutes />
        </ThemeProvider>
      </LanguageProvider>
    </BrowserRouter>
  )
}
