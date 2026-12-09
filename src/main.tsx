import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/unbounded'
import '@fontsource-variable/schibsted-grotesk'
import './styles/global.css'
import { prefersMotion } from './lib/motion'
import App from './App'

document.documentElement.classList.toggle('motion', prefersMotion())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
