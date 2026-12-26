import { useEffect, useState } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion'
import { GraduationCap, Users, ArrowUpRight, BookOpen, Briefcase, Palette } from 'lucide-react'
import { Section, Button, jump } from './ui'

const ROLES = [
  { label: 'Learners', Icon: BookOpen },
  { label: 'Educators', Icon: GraduationCap },
  { label: 'Professionals', Icon: Briefcase },
  { label: 'Creators', Icon: Palette },
]

const CARDS = [
  {
    Icon: GraduationCap,
    from: -40,
    glow: 'rgba(251,191,36,0.28)',
    box: 'border-amber-200 bg-amber-50',
    badge: 'bg-amber-400 text-slate-950',
    line: 'bg-amber-400',
    text: (
      <>
        <strong className="text-slate-950">Leteski</strong> brings learners, educators,
        professionals and creators together in one connected digital learning ecosystem.
      </>
    ),
  },
  {
    Icon: Users,
    from: 40,
    glow: 'rgba(139,92,246,0.22)',
    box: 'border-violet-200 bg-violet-50',
    badge: 'bg-violet-600 text-white',
    line: 'bg-violet-500',
    text: (
      <>
        Whether you're looking to master a new skill, share your expertise or connect with
        like-minded individuals, <strong className="text-slate-950">Leteski</strong> helps you
        take the next step towards personal and professional growth.
      </>
    ),
  },
]

const QUOTE = ['Learn without boundaries.', 'Share without limitations.', 'Grow together.']

// Card with 3D tilt and a light that follows the mouse (mouse only, so touch scroll stays smooth)
function TiltCard({ card, reduced }) {
  const { Icon, from, glow, box, badge, line, text } = card
  const x = useMotionValue(-300)
  const y = useMotionValue(-300)
  const rotateX = useSpring(0, { stiffness: 150, damping: 18 })
  const rotateY = useSpring(0, { stiffness: 150, damping: 18 })
  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${x}px ${y}px, ${glow}, transparent 70%)`

  const move = (e) => {
    if (reduced || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    x.set(e.clientX - r.left)
    y.set(e.clientY - r.top)
    rotateY.set(((e.clientX - r.left) / r.width - 0.5) * 8)
    rotateX.set(((e.clientY - r.top) / r.height - 0.5) * -8)
  }

  const leave = () => {
    x.set(-300)
    y.set(-300)
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: reduced ? 0 : from, scale: reduced ? 1 : 0.92 }}
      whileInView={{ opacity: 1, x: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ type: 'spring', stiffness: 90, damping: 16 }}
      className="min-w-0"
    >
      <motion.article
        onPointerMove={move}
        onPointerLeave={leave}
        whileTap={reduced ? undefined : { scale: 0.98 }}
        style={{ rotateX, rotateY, transformPerspective: 900 }}
        className={`relative h-full overflow-hidden rounded-3xl border p-5 sm:p-8 ${box}`}
      >
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: spotlight }}
        />
        <motion.div
          aria-hidden="true"
          initial={{ rotate: reduced ? 0 : -180, scale: reduced ? 1 : 0 }}
          whileInView={{ rotate: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', delay: 0.25 }}
          className={`relative mb-5 flex h-12 w-12 items-center justify-center rounded-2xl sm:h-14 sm:w-14 ${badge}`}
        >
          <Icon size={26} />
        </motion.div>
        <p className="relative text-base leading-relaxed text-slate-700 sm:text-lg">{text}</p>
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: reduced ? 1 : 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className={`relative mt-6 h-1.5 origin-left rounded-full ${line}`}
        />
      </motion.article>
    </motion.div>
  )
}

export default function About() {
  const reduced = useReducedMotion()
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (reduced) return
    const timer = setInterval(() => setActive((i) => (i + 1) % ROLES.length), 2200)
    return () => clearInterval(timer)
  }, [reduced, active])

  return (
    <Section
      id="about"
      title="Everyone Has Something to Learn. Everyone Has Something to Teach."
      intro="More than just a learning platform."
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Roles: a highlight slides between them. 2 columns on phones, 4 on larger screens */}
        <div className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
          {ROLES.map(({ label, Icon }, i) => (
            <button
              key={label}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={active === i}
              className={`relative flex min-h-[48px] min-w-0 items-center justify-center gap-2 rounded-2xl border border-slate-200 px-2 text-sm font-semibold transition-colors sm:text-base ${
                active === i ? 'text-white' : 'text-slate-700'
              }`}
            >
              {active === i && (
                <motion.span
                  layoutId="about-role"
                  transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 300, damping: 28 }}
                  className="absolute inset-0 rounded-2xl bg-slate-950"
                />
              )}
              <Icon size={18} className="relative shrink-0" />
              <span className="relative">{label}</span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
          {CARDS.map((card, i) => (
            <TiltCard key={i} card={card} reduced={reduced} />
          ))}
        </div>

        {/* Quote with spinning border and word-by-word reveal */}
        <div className="relative mt-5 overflow-hidden rounded-3xl p-0.5 md:mt-6">
          <motion.div
            aria-hidden="true"
            style={{ x: '-50%', y: '-50%' }}
            animate={reduced ? undefined : { rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            className="absolute left-1/2 top-1/2 aspect-square w-[220%] bg-[conic-gradient(#fbbf24,#fb7185,#8b5cf6,#38bdf8,#fbbf24)]"
          />

          <div className="relative flex flex-col items-center rounded-[22px] bg-white px-4 py-10 text-center sm:px-10 sm:py-14">
            <motion.p
              initial={reduced ? false : 'hidden'}
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
              className="font-display text-2xl font-bold leading-snug tracking-tight text-slate-950 sm:text-3xl lg:text-4xl"
            >
              {QUOTE.map((sentence, s) => (
                <span key={sentence} className="mt-2 block">
                  {sentence.split(' ').map((word, w) => (
                    <motion.span
                      key={w}
                      variants={{
                        hidden: { opacity: 0, y: 24, rotate: 6 },
                        visible: { opacity: 1, y: 0, rotate: 0 },
                      }}
                      className={`mr-[0.25em] inline-block last:mr-0 ${s === 2 ? 'text-orange-600' : ''}`}
                    >
                      {word}
                    </motion.span>
                  ))}
                </span>
              ))}
            </motion.p>

            <motion.div
              whileHover={reduced ? undefined : { scale: 1.05 }}
              whileTap={reduced ? undefined : { scale: 0.96 }}
              className="mt-8 w-full sm:w-auto [&>*]:w-full"
            >
              <Button onClick={() => jump('features')}>
                <span className="inline-flex items-center justify-center gap-2">
                  Discover Leteski
                  <ArrowUpRight size={18} />
                </span>
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </Section>
  )
}