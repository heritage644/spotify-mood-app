import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { SpotifyProvider } from './context-folder/context.tsx'
import './index.css'

import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SpotifyProvider>
       <App />
    </SpotifyProvider>
  </StrictMode>,
)
