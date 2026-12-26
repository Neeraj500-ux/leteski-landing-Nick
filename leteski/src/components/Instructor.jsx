import { motion, useReducedMotion, MotionConfig } from 'framer-motion'
import { ArrowRight, Share2, Video, Users, Lightbulb, Wallet, BadgeCheck } from 'lucide-react'
import { Section, go } from './ui'

const points = [
  ['Share Your Expertise', Share2, '#7c3aed'],
  ['Conduct Online Classes', Video, '#e11d48'],
  ['Reach Interested Learners', Users, '#0369a1'],
  ['Create Learning Experiences', Lightbulb, '#d97706'],
  ['Explore Earning Opportunities', Wallet, '#047857'],
  ['Build Your Teaching Identity', BadgeCheck, '#c2410c'],
]

const loop = (duration) => ({ duration, repeat: Infinity, ease: 'easeInOut' })

export default function Instructor() {
  const reduced = useReducedMotion()

  return (
    <Section id="teach" title="Turn What You Know Into Something Extraordinary." intro="Your knowledge has value.">
      <MotionConfig reducedMotion="user">
        <div className="relative isolate mx-auto w-full max-w-6xl overflow-hidden rounded-[2rem] border border-violet-100 bg-gradient-to-b from-violet-50 via-white to-amber-50 px-3 py-8 sm:px-8 sm:py-14">
          <div aria-hidden="true" className="absolute inset-0 -z-10 [background-image:radial-gradient(#8b5cf633_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
          <motion.div aria-hidden="true" className="absolute -left-32 -top-32 -z-10 h-96 w-96 rounded-full bg-violet-300/40 blur-3xl" animate={reduced ? undefined : { x: [0, 120, 0], y: [0, 80, 0] }} transition={loop(14)} />
          <motion.div aria-hidden="true" className="absolute -bottom-32 -right-32 -z-10 h-96 w-96 rounded-full bg-rose-300/30 blur-3xl" animate={reduced ? undefined : { x: [0, -110, 0], y: [0, -90, 0] }} transition={loop(17)} />

          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[2fr_3fr] lg:gap-10">
            <div className="min-w-0 rounded-3xl bg-slate-950 p-6 text-white shadow-2xl shadow-violet-900/30 sm:p-8">
              <p className="text-lg font-bold leading-snug sm:text-2xl">Are you a teacher, trainer, coach, freelancer, professional or passionate creator?</p>
              <span aria-hidden="true" className="my-5 block h-1 w-16 rounded-full bg-gradient-to-r from-violet-500 via-rose-500 to-amber-500" />
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">Leteski gives you a platform to share your expertise, connect with learners and explore earning opportunities through online teaching.</p>
            </div>

            <ul className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
              {points.map(([text, Icon, color], i) => (
                <motion.li
                  key={text}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, type: 'spring', stiffness: 120, damping: 16 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="group relative flex items-center gap-3 overflow-hidden rounded-2xl bg-white p-4 text-sm font-bold text-slate-900 sm:text-base"
                  style={{ boxShadow: `0 18px 36px -22px ${color}` }}
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" style={{ background: color }}>
                    <Icon aria-hidden="true" size={22} />
                  </span>
                  <span className="min-w-0">{text}</span>
                  <span aria-hidden="true" className="absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100" style={{ background: color }} />
                </motion.li>
              ))}
            </ul>
          </div>

          <p className="mx-auto mt-10 max-w-2xl text-center font-display text-xl font-bold text-slate-900 sm:text-3xl">Your knowledge could be the beginning of someone else's success story.</p>

          <div className="mt-7 flex justify-center">
            <motion.button
              type="button"
              onClick={() => go('Becoming an Instructor')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="group relative flex min-h-[60px] w-full items-center justify-between gap-3 overflow-hidden rounded-full border-2 border-black bg-black py-2 pl-5 pr-2 text-base font-bold text-white shadow-xl shadow-black/30 transition-colors duration-300 hover:text-black focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-black sm:w-auto sm:gap-6 sm:pl-8 sm:text-lg"
            >
              <span aria-hidden="true" className="absolute inset-0 translate-y-full bg-white transition-transform duration-300 group-hover:translate-y-0 motion-reduce:transition-none" />
              <span className="relative">Become an Instructor</span>
              <span aria-hidden="true" className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-black transition duration-300 group-hover:-rotate-45 group-hover:bg-black group-hover:text-white">
                <ArrowRight size={22} />
              </span>
            </motion.button>
          </div>
        </div>
      </MotionConfig>
    </Section>
  )
}