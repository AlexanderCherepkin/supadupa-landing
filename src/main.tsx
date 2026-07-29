import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import './index.css'
import App from './App.tsx'

// Register the offline-capable service worker in production builds.
// Also unregister any legacy cached workers on localhost so local preview always serves fresh builds.
if ('serviceWorker' in navigator && import.meta.env.MODE !== 'test') {
  window.addEventListener('load', () => {
    navigator.serviceWorker.getRegistrations().then((registrations) => {
      registrations.forEach((registration) => {
        if (
          location.hostname === '127.0.0.1' ||
          location.hostname === 'localhost'
        ) {
          registration.unregister().then(() => {
            console.log('SW unregistered for local preview')
          })
        }
      })
    })

    if (location.hostname !== '127.0.0.1' && location.hostname !== 'localhost') {
      navigator.serviceWorker
        .register('/sw.js')
        .then((registration) => {
          console.log('SW registered:', registration.scope)
        })
        .catch((error) => {
          console.warn('SW registration failed:', error)
        })
    }
  })
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </StrictMode>,
)
