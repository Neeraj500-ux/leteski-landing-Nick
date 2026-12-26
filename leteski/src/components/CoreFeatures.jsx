import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { BookOpen, Wallet, Repeat, ArrowRight } from 'lucide-react'
import { Section, go, jump } from './ui'

const items = [
  [BookOpen, 'Learn New Skills', 'Explore subjects that match your interests, connect with instructors and develop practical skills through online courses and interactive sessions.', 'Explore Skills', () => jump('skills'), 'bg-brand text-white'],
  [Wallet, 'Teach & Earn', 'Turn your experience and expertise into earning opportunities. Share your knowledge, conduct online sessions and connect with people who want to learn from you.', 'Start Teaching', () => go('Becoming an Instructor'), 'bg-sun text-ink'],
  [Repeat, 'Exchange Your Skills', 'Teach something you know in exchange for learning something new. Discover the power of collaborative, knowledge-driven learning.', 'Explore Skill Exchange', () => jump('exchange'), 'bg-leaf text-white'],
]

// Each icon has its own movement
const moves = [
  { rotateY: [0, 180, 360] },
  { y: [0, -10, 0], scale: [1, 1.12, 1] },
  { rotate: [0, 180, 360] },
]

const forever = (duration, extra) => ({ duration, repeat: Infinity, ease: 'easeInOut', ...extra })

function Card({ item, n, reduced }) {
  const [Icon, title, text, cta, onClick, bg] = item
  const x = useMotionValue(-400)
  const y = useMotionValue(-400)
  const rotateX = useSpring(0, { stiffness: 150, damping: 18 })
  const rotateY = useSpring(0, { stiffness: 150, damping: 18 })
  const light = useMotionTemplate`radial-gradient(320px circle at ${x}px ${y}px, rgba(255,255,255,0.3), transparent 70%)`

  const move = (e) => {
    if (reduced || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    x.set(e.clientX - r.left)
    y.set(e.clientY - r.top)
    rotateY.set(((e.clientX - r.left) / r.width - 0.5) * 10)
    rotateX.set(((e.clientY - r.top) / r.height - 0.5) * -10)
  }

  const leave = () => {
    x.set(-400)
    y.set(-400)
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 80, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ type: 'spring', stiffness: 80, damping: 14, delay: n * 0.15 }}
      className="min-w-0"
    >
      <motion.article
        onPointerMove={move}
        onPointerLeave={leave}
        whileHover={reduced ? undefined : { y: -12 }}
        style={{ rotateX, rotateY, transformPerspective: 900 }}
        className={`relative isolate flex h-full flex-col items-start overflow-hidden rounded-[2rem] p-8 shadow-2xl shadow-slate-900/20 sm:p-10 lg:min-h-[30rem] ${bg}`}
      >
        <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" style={{ background: light }} />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-white/25 via-transparent to-black/20" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-3 rounded-[1.5rem] border border-white/25" />

        {/* Moving rings in the corner */}
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 -z-10 h-56 w-56 rounded-full border-2 border-current opacity-10"
            animate={reduced ? undefined : { scale: [0.4, 1.6], opacity: [0.35, 0] }}
            transition={forever(4.5, { delay: i * 1.5, ease: 'easeOut' })}
          />
        ))}

        {/* Large faded icon in the background */}
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -right-8 -z-10 opacity-10"
          animate={reduced ? undefined : { rotate: [-12, 8, -12], y: [0, -14, 0] }}
          transition={forever(7)}
        >
          <Icon size={200} strokeWidth={1.2} />
        </motion.span>

        <motion.span
          aria-hidden="true"
          className="flex h-20 w-20 items-center justify-center rounded-3xl border border-white/40 bg-white/20 shadow-lg backdrop-blur"
          animate={reduced ? undefined : moves[n]}
          transition={forever(3.5, { repeatDelay: 0.8 })}
        >
          <Icon size={38} />
        </motion.span>

        <h3 className="mt-8 text-2xl font-extrabold sm:text-3xl">{title}</h3>
        <p className="mb-8 mt-4 flex-1 leading-relaxed sm:text-lg">{text}</p>

        <motion.button
          type="button"
          onClick={onClick}
          whileHover={reduced ? undefined : 'hover'}
          whileTap={reduced ? undefined : { scale: 0.96 }}
          className="relative flex min-h-[60px] w-full items-center justify-between gap-3 overflow-hidden rounded-full bg-white py-2 pl-6 pr-2 text-left text-base font-bold text-slate-950 shadow-xl shadow-black/20 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-slate-950"
        >
          {/* Dark fill slides in on hover */}
          <motion.span
            aria-hidden="true"
            className="absolute inset-0 origin-left bg-slate-950"
            initial={{ scaleX: 0 }}
            variants={{ hover: { scaleX: 1 } }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
          <motion.span className="relative" variants={{ hover: { color: '#ffffff' } }}>
            {cta}
          </motion.span>
          <motion.span
            aria-hidden="true"
            className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-950 text-white"
            variants={{ hover: { backgroundColor: '#ffffff', color: '#020617', rotate: -45 } }}
          >
            <motion.span
              className="inline-flex"
              animate={reduced ? undefined : { x: [0, 4, 0] }}
              transition={forever(1.3)}
            >
              <ArrowRight size={20} />
            </motion.span>
          </motion.span>
        </motion.button>
      </motion.article>
    </motion.div>
  )
}

export default function CoreFeatures() {
  const reduced = useReducedMotion()

  return (
    <Section id="features" className="bg-mist" title="Three Ways to Transform Your Potential" intro="One platform. Multiple opportunities. Endless possibilities.">
      <div className="mx-auto grid w-full max-w-6xl gap-5 lg:grid-cols-3 lg:gap-6">
        {items.map((item, n) => (
          <Card key={item[1]} item={item} n={n} reduced={reduced} />
        ))}
      </div>
    </Section>
  )
}