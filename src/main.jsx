import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Fonts are served with the site (not from Google Fonts): no extra connection to another server, and no late
// swap that shifts the hero text. Variable fonts cover every weight in one file. Cormorant's italic is used in
// Why Choose Us.
import '@fontsource-variable/inter'
import '@fontsource-variable/cormorant-garamond'
import '@fontsource-variable/cormorant-garamond/wght-italic.css'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
