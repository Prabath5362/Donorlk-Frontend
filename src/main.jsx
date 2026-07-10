import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

import './index.css'
import App from './App.jsx'

// Contexts (order matters — Auth must wrap Socket)
import { ThemeProvider } from './contexts/ThemeContext'
import { AuthProvider }  from './contexts/AuthContext'
import { SocketProvider } from './contexts/SocketContext'

// ── Entry Point ───────────────────────────────────────────────────────────────
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <SocketProvider>
            <App />
          </SocketProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>
)
