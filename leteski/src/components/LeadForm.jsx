import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { MotionConfig, motion } from 'framer-motion'
import { ArrowRight, Check, LayoutGrid, Mail, Phone, Sparkles, User, X } from 'lucide-react'
import { Section } from './ui'
import { cats } from './SkillCategories'
import { links } from '../links'

const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzhVD-ckb5kosgzcxhyN5Kdif_LTSfFdW_YLeBgK1y6L_C6mrS1q8YYEBQakldrxPM3/exec'

const interests = ['Learning New Skills', 'Become a Teacher', 'Exchanging Skills', 'General Enquiry']
const blank = { name: '', email: '', mobile: '', interest: '', category: '' }

// text-base on phones stops iOS from zooming into the field
const input = 'mt-2 block min-h-[52px] w-full min-w-0 rounded-2xl border-2 border-slate-200 bg-white px-4 text-base font-medium text-slate-900 outline-none transition duration-300 placeholder:text-slate-400 hover:border-violet-300 focus:-translate-y-0.5 focus:border-violet-600 focus:ring-4 focus:ring-violet-200'

const rise = (i) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { delay: i * 0.08, type: 'spring', stiffness: 120, damping: 16 },
})

function Field({ i, icon: Icon, title, done, wide, children }) {
  return (
    <motion.label {...rise(i)} className={`block min-w-0 text-sm font-bold text-slate-700 ${wide ? 'sm:col-span-2' : ''}`}>
      <span className="flex items-center gap-2">
        <Icon aria-hidden="true" size={16} className="text-violet-600" />
        {title}
        {done && (
          <motion.span aria-hidden="true" initial={{ scale: 0 }} animate={{ scale: 1 }} className="ml-auto grid h-5 w-5 place-items-center rounded-full bg-emerald-500 text-white">
            <Check size={12} strokeWidth={3} />
          </motion.span>
        )}
      </span>
      {children}
    </motion.label>
  )
}

// Full-screen thank-you view, shown after a successful submit
function ThankYou({ name, onClose }) {
  const button = useRef(null)
  const close = useRef(onClose)
  close.current = onClose

  useEffect(() => {
    const before = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    button.current?.focus()
    // Only one control on this screen, so Tab stays on it
    const onKey = (e) => {
      if (e.key === 'Escape') close.current()
      if (e.key === 'Tab') {
        e.preventDefault()
        button.current?.focus()
      }
    }
    addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = before
      removeEventListener('keydown', onKey)
    }
  }, [])

  return createPortal(
    <MotionConfig reducedMotion="user">
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="thank-you-title"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 z-[100] overflow-y-auto bg-gradient-to-br from-violet-50 via-white to-amber-50"
      >
        <div className="flex min-h-full flex-col items-center justify-center px-6 py-10 text-center">
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0, rotate: -45 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 160, damping: 12, delay: 0.15 }}
            className="grid h-24 w-24 place-items-center rounded-full bg-emerald-500 text-white shadow-xl shadow-emerald-500/30 sm:h-32 sm:w-32"
          >
            <Check className="h-12 w-12 sm:h-16 sm:w-16" strokeWidth={3} />
          </motion.div>

          <h2 id="thank-you-title" className="mt-8 max-w-2xl break-words text-3xl font-extrabold text-slate-900 sm:text-5xl">
            Thank you{name ? `, ${name}` : ''}!
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600 sm:text-lg">
            Your details have been sent to Leteski.
          </p>

          <button
            ref={button}
            type="button"
            onClick={onClose}
            className="mt-8 min-h-[56px] w-full max-w-xs rounded-full bg-black px-8 text-base font-bold text-white transition hover:bg-violet-700 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-black"
          >
            Back to website
          </button>
        </div>
      </motion.div>
    </MotionConfig>,
    document.body
  )
}

function EnquiryDialog({ children, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    const before = document.body.style.overflow
    dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = before
    }
  }, [])

  return createPortal(
    <dialog
      ref={ref}
      aria-labelledby="enquiry-title"
      onClose={onClose}
      onClick={e => {
        if (e.target === e.currentTarget) e.currentTarget.close()
      }}
      className="m-auto max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-3xl overflow-y-auto overscroll-contain rounded-3xl bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-slate-950/60"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between gap-3 bg-white px-5 py-3 sm:px-8 sm:py-4">
        <h2 id="enquiry-title" className="text-xl font-extrabold sm:text-2xl">Enquire about Leteski</h2>
        <button
          type="button"
          aria-label="Close enquiry form"
          onClick={() => ref.current.close()}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-slate-100 hover:bg-violet-100 focus-visible:outline-violet-700"
        >
          <X size={20} />
        </button>
      </div>
      {children}
    </dialog>,
    document.body
  )
}

export default function LeadForm({ interest = '', category = '', onClose }) {
  const [v, set] = useState(() => ({ ...blank, interest, category }))
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [name, setName] = useState('')

  const bind = (k) => ({
    name: k,
    value: v[k],
    required: true,
    className: input,
    onChange: (e) => {
      set({ ...v, [k]: e.target.value })
      setStatus((s) => (s === 'sending' ? s : 'idle'))
    },
  })

  const submit = async (e) => {
    e.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    const form = e.target
    try {
      const res = await fetch(SCRIPT_URL, {
        method: 'POST',
        // phone and message match the sheet's column names
        body: new URLSearchParams({
          ...v,
          phone: v.mobile,
          message: `Interest: ${v.interest} | Category: ${v.category}`,
          consent: 'yes',
        }),
      })
      const data = await res.json()
      if (data.result !== 'success') throw new Error(data.message)
      setName(v.name.trim().split(' ')[0])
      set(blank)
      form.reset() // unticks the consent box
      setStatus('success')
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  const filled = Object.values(v).filter(Boolean).length

  const form = (
      <MotionConfig reducedMotion="user">
        <div className="relative isolate mx-auto w-full max-w-4xl overflow-hidden rounded-3xl border border-white bg-gradient-to-br from-violet-50 via-white to-amber-50 p-3 shadow-[0_50px_100px_-50px_#7c3aed66] ring-1 ring-violet-100 sm:rounded-[2rem] sm:p-8">
          <motion.div aria-hidden="true" className="absolute -left-28 -top-28 -z-10 h-80 w-80 rounded-full bg-violet-300/40 blur-3xl" animate={{ x: [0, 90, 0], y: [0, 60, 0] }} transition={{ duration: 14, repeat: Infinity }} />
          <motion.div aria-hidden="true" className="absolute -bottom-28 -right-28 -z-10 h-80 w-80 rounded-full bg-rose-300/30 blur-3xl" animate={{ x: [0, -90, 0], y: [0, -60, 0] }} transition={{ duration: 17, repeat: Infinity }} />

          <form onSubmit={submit} className="grid grid-cols-1 gap-4 rounded-2xl bg-white/90 p-4 text-left shadow-xl shadow-violet-900/10 sm:grid-cols-2 sm:gap-5 sm:rounded-3xl sm:p-8">
            {/* Fills as the form is completed */}
            <div aria-hidden="true" className="h-1.5 overflow-hidden rounded-full bg-slate-100 sm:col-span-2">
              <motion.div className="h-full origin-left bg-gradient-to-r from-violet-600 via-rose-500 to-amber-500" initial={false} animate={{ scaleX: filled / 5 }} transition={{ type: 'spring', stiffness: 120, damping: 18 }} />
            </div>

            <Field i={0} icon={User} title="Full Name" done={v.name}>
              <input {...bind('name')} autoComplete="name" placeholder="Your name" />
            </Field>
            <Field i={1} icon={Mail} title="Email Address" done={v.email.includes('@')}>
              <input type="email" {...bind('email')} autoComplete="email" placeholder="you@example.com" />
            </Field>
            <Field i={2} icon={Phone} title="Mobile Number" done={v.mobile.length >= 10}>
              <input type="tel" pattern="[+0-9 ]{10,15}" title="10 to 15 digits" autoComplete="tel" {...bind('mobile')} placeholder="10-digit number" />
            </Field>
            <Field i={3} icon={Sparkles} title="I Am Interested In" done={v.interest}>
              <select {...bind('interest')}>
                <option value="">Select one</option>
                {interests.map((x) => <option key={x}>{x}</option>)}
              </select>
            </Field>
            <Field i={4} icon={LayoutGrid} title="Preferred Skill Category" done={v.category} wide>
              <select {...bind('category')}>
                <option value="">Select one</option>
                {cats.map((c) => <option key={c[1]}>{c[1]}</option>)}
              </select>
            </Field>

            <motion.label {...rise(5)} className="flex gap-3 text-sm leading-relaxed text-slate-600 sm:col-span-2">
              <input type="checkbox" required className="mt-0.5 h-5 w-5 shrink-0 accent-violet-600" />
              <span>I agree to be contacted regarding Leteski's services and learning opportunities, in accordance with the <a className="font-bold text-violet-700 underline" href={links.privacy}>Privacy Policy</a>.</span>
            </motion.label>

            <motion.div {...rise(6)} className="sm:col-span-2">
              <motion.button type="submit" disabled={status === 'sending'} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} className="group relative flex min-h-[60px] w-full items-center justify-between gap-3 overflow-hidden rounded-full border-2 border-black bg-black py-2 pl-6 pr-2 text-base font-bold text-white shadow-xl shadow-black/25 transition-colors duration-300 hover:text-black focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-black disabled:cursor-wait disabled:opacity-60 sm:pl-8 sm:text-lg">
                <span aria-hidden="true" className="absolute inset-0 translate-y-full bg-white transition-transform duration-300 group-hover:translate-y-0 motion-reduce:transition-none" />
                <span className="relative">{status === 'sending' ? 'Sending...' : 'Get Started Now'}</span>
                <span aria-hidden="true" className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-black transition duration-300 group-hover:-rotate-45 group-hover:bg-black group-hover:text-white">
                  <ArrowRight size={22} />
                </span>
              </motion.button>
            </motion.div>

            {status === 'error' && (
              <p role="alert" className="rounded-2xl bg-rose-50 p-4 text-sm font-bold text-rose-800 ring-1 ring-rose-200 sm:col-span-2">
                Something went wrong. Please try again.
              </p>
            )}
          </form>
        </div>
      </MotionConfig>
  )

  if (onClose) {
    return status === 'success'
      ? <ThankYou name={name} onClose={onClose} />
      : <EnquiryDialog onClose={onClose}>{form}</EnquiryDialog>
  }

  return (
    <Section id="join" title="Ready to Unlock Your Potential?" intro="Take the first step towards learning, teaching or exchanging skills with Leteski.">
      {form}
      {status === 'success' && <ThankYou name={name} onClose={() => setStatus('idle')} />}
    </Section>
  )
}