import { useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { setupNavbar } from './navbar'
import App from './App'

function DevPage() {
  useEffect(setupNavbar, [])
  return <App />
}

createRoot(document.getElementById('root')).render(<DevPage />)
