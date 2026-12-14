import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'framer-motion'
import App from './App.tsx'
import './styles/base.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* "user" makes every Framer Motion animation honour prefers-reduced-motion. */}
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </StrictMode>,
)
