import { useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { setupNavbar } from './navbar'
import { setupLearnForm } from './learnForm'
import App from './App'

function DevPage() {
  useEffect(setupNavbar, [])
  useEffect(setupLearnForm, [])
  return <App />
}

createRoot(document.getElementById('root')).render(<DevPage />)
