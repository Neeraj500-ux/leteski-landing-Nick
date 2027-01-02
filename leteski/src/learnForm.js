import { links } from './links'

const scriptUrl = import.meta.env.VITE_LEARN_SCRIPT_URL?.trim() ||
  'https://script.google.com/macros/s/AKfycbzyXPpAQuHjqJoXfvTub_DubCdn-uo4nP0uKRdz-2ZERfucKvhCYHgvf25ZSJ1RrIBWwA/exec'

// Delegation works both before hydration and when a section replaces its buttons.
export function setupLearnForm() {
  const dialog = document.getElementById('learn-dialog')
  const form = dialog.querySelector('form')
  const mobile = form.elements.namedItem('mobile')
  const fields = form.querySelector('fieldset')
  const submit = form.querySelector('button[type="submit"]')
  const label = submit.querySelector('span')
  const message = form.querySelector('[role="alert"]')
  const controller = new AbortController()
  const { signal } = controller
  let request

  mobile.addEventListener('input', () => {
    mobile.value = mobile.value.replace(/\D/g, '')
  }, { signal })

  // Strip a pasted country code before the browser applies the 10-digit limit.
  mobile.addEventListener('paste', e => {
    const digits = e.clipboardData.getData('text').replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '')
    e.preventDefault()
    if (digits.length === 10) mobile.value = digits
    else if (digits && mobile.value.length - (mobile.selectionEnd - mobile.selectionStart) + digits.length <= 10) {
      mobile.setRangeText(digits, mobile.selectionStart, mobile.selectionEnd, 'end')
    }
  }, { signal })

  document.addEventListener('click', e => {
    if (dialog.open || !e.target.closest('button[aria-controls="learn-dialog"]')) return
    dialog.showModal()
    form.elements.namedItem('name').focus()
  }, { signal })

  dialog.querySelector('button[type="button"]').addEventListener('click', () => dialog.close(), { signal })
  dialog.addEventListener('click', e => {
    if (e.target === dialog) dialog.close()
  }, { signal })
  dialog.addEventListener('close', () => {
    request?.abort()
    message.textContent = ''
    form.reset()
  }, { signal })

  form.addEventListener('submit', async e => {
    e.preventDefault()
    if (request) return

    const body = new URLSearchParams(new FormData(form))
    body.set('mobile', '+91' + mobile.value)
    message.textContent = ''
    request = new AbortController()
    const timeout = setTimeout(() => request.abort(), 30000)
    fields.disabled = submit.disabled = true
    label.textContent = 'Saving...'
    try {
      const response = await fetch(scriptUrl, { method: 'POST', body, signal: request.signal })
      if (!response.ok) throw new Error('Submission failed')
      const data = await response.json()
      if (data.result !== 'success') throw new Error('Save not confirmed')
      if (dialog.open && !request.signal.aborted) {
        dialog.close()
        window.location.assign(links.login)
      }
    } catch {
      if (dialog.open) message.textContent = 'We couldn’t confirm your details were saved. Please try again.'
    } finally {
      clearTimeout(timeout)
      request = null
      fields.disabled = submit.disabled = false
      label.textContent = 'Continue to Login'
    }
  }, { signal })

  return () => {
    controller.abort()
    request?.abort()
  }
}
