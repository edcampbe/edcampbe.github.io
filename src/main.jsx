import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const root = document.getElementById('root')
const page = root.dataset.page

// Bookmarks from the original single-page portfolio.
function forwardBookmark() {
  const target = {
    '#projects': '/projects/',
    '#experience': '/experience/',
    '#skills': '/skills/',
    '#certifications': '/skills/#certifications',
  }[location.hash]
  if (!target) return false
  const url = new URL(target, location.origin)
  url.search = location.search
  location.replace(url)
  return true
}

if (page === 'about') window.addEventListener('hashchange', forwardBookmark)
if (page !== 'about' || !forwardBookmark()) {
  createRoot(root).render(
    <StrictMode>
      <App page={page} />
    </StrictMode>,
  )
}
