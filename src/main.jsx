import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { ErrorBoundary } from './components/ErrorBoundary.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { CityProvider } from './context/CityContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <ThemeProvider>
        <CityProvider>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </CityProvider>
      </ThemeProvider>
    </ErrorBoundary>
  </StrictMode>,
)
