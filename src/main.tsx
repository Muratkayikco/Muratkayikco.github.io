import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { Router } from 'wouter'
import { memoryLocation } from 'wouter/memory-location'
import { App } from './App'
import { startAnalytics } from './lib/analytics'
import './index.css'

const root = document.getElementById('root')!
/* Tek dosyalık önizlemede adres çubuğu yerine bellekteki adres kullanılır */
const hook = import.meta.env.MODE === 'onizleme' ? memoryLocation({ path: '/' }).hook : undefined
const app = (
  <StrictMode>
    <Router hook={hook}>
      <App />
    </Router>
  </StrictMode>
)

startAnalytics()
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
