import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { faqGroups } from '../faqData'
import { Reveal, Section } from './ui'

const colors = ['#6d28d9', '#0369a1', '#be123c', '#047857']
const ease = [0.22, 1, 0.36, 1]

function FAQItem({ item, color }) {
  const { id, question, answer } = item
  const [open, setOpen] = useState(false)

  return (
    <li
      className="overflow-hidden rounded-2xl border-2 bg-white transition-[border-color,box-shadow] duration-300"
      style={{
        borderColor: open ? color : 'transparent',
        boxShadow: open ? `0 24px 40px -24px ${color}66` : '0 8px 24px -18px #1e1b4b55',
      }}
    >
      <h4 className="font-display tracking-tight">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`faq-a-${id}`}
          onClick={() => setOpen(!open)}
          className="group flex min-h-[64px] w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-bold text-black focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-violet-600 sm:px-6 sm:text-lg"
        >
          <span className="w-5 shrink-0 tabular-nums sm:w-6" style={{ color }}>{id}.</span>
          <span className="min-w-0 flex-1 transition-transform duration-300 group-hover:translate-x-1">
            {question}
          </span>
          <motion.span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full sm:h-10 sm:w-10"
            initial={false}
            animate={{ rotate: open ? 135 : 0, backgroundColor: open ? color : '#f1f5f9', color: open ? '#ffffff' : '#0f172a' }}
            transition={{ type: 'spring', stiffness: 220, damping: 16 }}
          >
            <Plus size={20} />
          </motion.span>
        </button>
      </h4>
      <motion.div
        id={`faq-a-${id}`}
        initial={false}
        animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0, visibility: open ? 'visible' : 'hidden' }}
        transition={{ duration: 0.4, ease }}
        className="overflow-hidden"
      >
        <div className="space-y-3 break-words px-4 pb-5 text-sm leading-relaxed text-slate-600 sm:pl-[60px] sm:pr-12 sm:text-base sm:leading-relaxed [&_a]:text-brand [&_a]:underline [&_strong]:text-ink">
          {answer}
        </div>
      </motion.div>
    </li>
  )
}

export default function FAQ() {
  return (
    <Section id="faq">
      <Reveal className="mx-auto mb-10 max-w-4xl text-center">
        <h2 className="text-balance text-3xl font-extrabold md:text-5xl">leteski | Frequently Asked Questions</h2>
        <p className="mt-4 text-lg opacity-80">Learn. Teach. Exchange.</p>
      </Reveal>
      <div className="relative isolate mx-auto flex w-full max-w-4xl flex-col gap-8 overflow-hidden rounded-3xl border border-white bg-gradient-to-br from-violet-50 via-white to-amber-50 px-2.5 py-5 text-left shadow-[0_50px_100px_-50px_#7c3aed66] ring-1 ring-violet-100 sm:rounded-[2rem] sm:p-8">
        <motion.div aria-hidden="true" className="absolute -right-28 -top-28 -z-10 h-80 w-80 rounded-full bg-violet-300/40 blur-3xl" animate={{ x: [0, -80, 0], y: [0, 100, 0] }} transition={{ duration: 15, repeat: Infinity }} />
        {faqGroups.map(({ title, items }, index) => (
          <div key={title}>
            <h3 className="mb-4 px-2 text-xl font-extrabold sm:text-2xl">{title}</h3>
            <ul className="space-y-2.5 sm:space-y-3">
              {items.map(item => <FAQItem key={item.id} item={item} color={colors[index]} />)}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
