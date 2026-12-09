import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App1 from './App1.jsx'
import { BrowserRouter } from 'react-router-dom'
import LayoutApp from './LayoutApp.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App1 />
      <LayoutApp />
    </BrowserRouter>
  </StrictMode>,
)
