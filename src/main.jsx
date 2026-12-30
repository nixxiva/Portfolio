import { StrictMode } from 'react'
import { preload } from 'react-dom'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import village from './interactive/art/approved.webp'
import sunset from './interactive/art/evening.webp'
import desktop from './interactive/art/desktop.webp'
import peaks from './interactive/art/peaks.webp'

// Start the first scene's artwork while the route code is still loading.
const path = window.location.pathname.replace(/\/$/, '')
const artwork = path === '' ? [village, sunset] : path === '/desktop' ? [desktop, peaks] : []
for (const image of artwork) preload(image, { as: 'image', fetchPriority: 'high' })

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
