import { useState } from 'react'
import { MotionConfig, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { Section } from './ui'

const qa = [
  ['What is Leteski?', 'Leteski is a digital platform that connects people interested in learning, teaching and exchanging skills.'],
  ['Who can join Leteski?', 'Students, professionals, educators, trainers, creators and individuals interested in developing or sharing skills can explore Leteski.'],
  ['Can I teach my own skills?', 'Yes. Individuals with relevant knowledge or expertise can explore teaching opportunities through the platform.'],
  ['Can I earn money by teaching on Leteski?', 'Leteski offers opportunities to teach through paid learning sessions. Earnings depend on applicable platform terms and participation.'],
  ['How does skill exchange work?', 'Skill exchange allows people to share their knowledge in return for learning another skill from someone else.'],
  ['Are online live classes available on Leteski?', 'Yes. Leteski supports interactive online learning sessions.'],
  ['What types of skills can I learn on Leteski?', 'You can explore technology, programming, AI, creative skills, fitness, wellness and personal and professional development.'],
  ['Where can I download the Leteski app?', 'The Leteski Android application is available on Google Play.'],
]

const colors = ['#6d28d9', '#0369a1', '#be123c', '#047857', '#c2410c', '#b45309']
const ease = [0.22, 1, 0.36, 1]

// "on Leteski" ko question me highlight karta hai
function Question({ text }) {
  const [before, after] = text.split('on Leteski')
  if (after === undefined) return text
  return (
    <>
      {before}
      <span className="whitespace-nowrap font-extrabold text-violet-700">on Leteski</span>
      {after}
    </>
  )
}

export default function FAQ() {
  const [open, setOpen] = useState(0)

  return (
    <Section id="faq" title="Frequently Asked Questions About Leteski">
      <MotionConfig reducedMotion="user">
        <div className="relative isolate mx-auto w-full max-w-4xl overflow-hidden rounded-3xl border border-white bg-gradient-to-br from-violet-50 via-white to-amber-50 p-2.5 text-left shadow-[0_50px_100px_-50px_#7c3aed66] ring-1 ring-violet-100 sm:rounded-[2rem] sm:p-8">
          <motion.div aria-hidden="true" className="absolute -right-28 -top-28 -z-10 h-80 w-80 rounded-full bg-violet-300/40 blur-3xl" animate={{ x: [0, -80, 0], y: [0, 100, 0] }} transition={{ duration: 15, repeat: Infinity }} />

          <ul className="space-y-2.5 sm:space-y-3">
            {qa.map(([q, a], i) => {
              const on = open === i
              const color = colors[i % colors.length]
              return (
                <motion.li
                  key={q}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (i % 4) * 0.08, duration: 0.6, ease }}
                  className="overflow-hidden rounded-2xl border-2 bg-white transition-[border-color,box-shadow] duration-300"
                  style={{ borderColor: on ? color : 'transparent', boxShadow: on ? `0 24px 40px -24px ${color}99` : '0 8px 24px -18px #1e1b4b55' }}
                >
                  <h3>
                    <button type="button" id={`faq-q-${i}`} aria-expanded={on} aria-controls={`faq-a-${i}`} onClick={() => setOpen(on ? -1 : i)} className="group flex min-h-[64px] w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-bold text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-violet-600 sm:px-6 sm:text-lg">
                      <span className="min-w-0 transition-transform duration-300 group-hover:translate-x-1">
                        <Question text={q} />
                      </span>
                      <motion.span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full" initial={false} animate={{ rotate: on ? 135 : 0, backgroundColor: on ? color : '#f1f5f9', color: on ? '#ffffff' : '#0f172a' }} transition={{ type: 'spring', stiffness: 220, damping: 16 }}>
                        <Plus size={20} />
                      </motion.span>
                    </button>
                  </h3>
                  <motion.div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} initial={false} animate={{ height: on ? 'auto' : 0, opacity: on ? 1 : 0, visibility: on ? 'visible' : 'hidden' }} transition={{ duration: 0.4, ease }} className="overflow-hidden">
                    <motion.p initial={false} animate={{ y: on ? 0 : -12 }} transition={{ duration: 0.4, ease }} className="px-4 pb-5 text-sm leading-relaxed text-slate-600 sm:px-6 sm:text-base">
                      {a}
                    </motion.p>
                  </motion.div>
                </motion.li>
              )
            })}
          </ul>
        </div>
      </MotionConfig>
    </Section>
  )
}