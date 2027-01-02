import './index.css'
import './components/Navbar.css'
import './components/Hero.css'
import './components/About.css'
import './components/WhyChoose.css'
import './components/AppDownload.css'
import './components/Footer.css'
import { setupNavbar } from './navbar'
import { setupLearnForm } from './learnForm'

// In production all text, links and layout are already in the document.
// Only start React when an interactive section is close enough to use.
function activateSections() {
  const modules = import.meta.glob(['./components/*.jsx', '!./components/{Hero,Navbar,LearnDialog,heroUi,ui}.jsx'])
  const sections = document.querySelectorAll('[data-section]')
  const activate = async section => {
    const load = modules[`./components/${section.dataset.section}.jsx`]
    const [{ hydrateSection }, { default: Component }] = await Promise.all([import('./hydrate'), load()])
    hydrateSection(section, Component)
  }
  if (!('IntersectionObserver' in window)) {
    sections.forEach(activate)
    return
  }
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue
      observer.unobserve(target)
      activate(target.closest('[data-section]'))
    }
  }, { rootMargin: '160px 0px' })

  // The phone mockup starts with a static title above its swipe controls.
  for (const section of sections) {
    observer.observe(section.querySelector('[data-swipe]') || section)
  }
}

if (import.meta.env.DEV) {
  import('./dev')
} else {
  setupNavbar()
  setupLearnForm()
  activateSections()
}
