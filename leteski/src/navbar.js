export function setupNavbar() {
  const header = document.querySelector('header')
  const nav = header.querySelector('nav')
  const action = nav.querySelector('.nx-action')
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  const controller = new AbortController()
  const { signal } = controller

  const compact = () => header.classList.toggle('nx-compact', window.scrollY > 24)
  window.addEventListener('scroll', compact, { passive: true, signal })

  nav.addEventListener('pointermove', e => {
    if (reduced.matches || e.pointerType !== 'mouse') return
    const rect = nav.getBoundingClientRect()
    const button = action.contains(e.target) && action.getBoundingClientRect()
    nav.style.setProperty('--x', (e.clientX - rect.left) + 'px')
    nav.style.setProperty('--y', (e.clientY - rect.top) + 'px')
    if (button) {
      const x = (e.clientX - button.left - button.width / 2) * 0.25
      const y = (e.clientY - button.top - button.height / 2) * 0.35
      action.style.transform = `translate(${x}px, ${y}px)`
    }
  }, { signal })
  action.addEventListener('pointerleave', () => { action.style.transform = '' }, { signal })

  return () => controller.abort()
}
