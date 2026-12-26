import { motion, useReducedMotion } from 'framer-motion'
import {
  BookOpen, Wallet, Repeat, ArrowUpRight,
  GraduationCap, Play, TrendingUp, IndianRupee, Code2, Palette,
} from 'lucide-react'
import { Section, go, jump } from './ui'

const items = [
  {
    Icon: BookOpen,
    title: 'Learn New Skills',
    text: 'Explore subjects that match your interests, connect with instructors and develop practical skills through online courses and interactive sessions.',
    cta: 'Explore Skills',
    action: () => jump('skills'),
    accent: '#6d28d9',
    tint: '#f4f0ff',
    minis: [GraduationCap, Play],
  },
  {
    Icon: Wallet,
    title: 'Teach & Earn',
    text: 'Turn your experience and expertise into earning opportunities. Share your knowledge, conduct online sessions and connect with people who want to learn from you.',
    cta: 'Start Teaching',
    action: () => go('Becoming an Instructor'),
    accent: '#b45309',
    tint: '#fdf6e9',
    minis: [TrendingUp, IndianRupee],
  },
  {
    Icon: Repeat,
    title: 'Exchange Your Skills',
    text: 'Teach something you know in exchange for learning something new. Discover the power of collaborative, knowledge-driven learning.',
    cta: 'Explore Skill Exchange',
    action: () => jump('exchange'),
    accent: '#0369a1',
    tint: '#edf7fd',
    minis: [Code2, Palette],
  },
]

const lift = 'transition-transform duration-700 ease-out motion-reduce:transition-none'

function Visual({ Icon, minis, accent, tint }) {
  const [First, Second] = minis
  const mini = `absolute flex h-12 w-12 items-center justify-center rounded-2xl bg-white ${lift}`
  const miniStyle = { color: accent, boxShadow: `0 14px 28px -14px ${accent}80` }

  return (
    <div
      aria-hidden="true"
      className="relative flex h-52 items-center justify-center overflow-hidden rounded-3xl"
      style={{ background: `linear-gradient(180deg, ${tint}, ${tint}66)` }}
    >
      {/* Two quiet rings */}
      <span className="absolute h-44 w-44 rounded-full border" style={{ borderColor: `${accent}1f` }} />
      <span className="absolute h-64 w-64 rounded-full border" style={{ borderColor: `${accent}12` }} />

      <span
        className={`relative flex h-24 w-24 items-center justify-center rounded-[28px] text-white group-hover:scale-105 ${lift}`}
        style={{
          background: `linear-gradient(145deg, ${accent}cc, ${accent})`,
          boxShadow: `inset 0 1px 0 #ffffff66, 0 24px 40px -18px ${accent}`,
        }}
      >
        <Icon size={40} strokeWidth={1.5} />
      </span>

      <span className={`${mini} left-[14%] top-8 group-hover:-translate-y-2`} style={miniStyle}>
        <First size={20} strokeWidth={1.7} />
      </span>
      <span className={`${mini} bottom-8 right-[14%] group-hover:translate-y-2`} style={miniStyle}>
        <Second size={20} strokeWidth={1.7} />
      </span>
    </div>
  )
}

function FeatureCard({ item, index, reduced }) {
  const { title, text, cta, action, accent } = item

  return (
    <motion.article
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group flex min-w-0 flex-col rounded-[32px] border border-slate-200/80 bg-white p-3 shadow-[0_1px_2px_#0f172a0a,0_24px_48px_-32px_#0f172a33] transition-shadow duration-500 hover:shadow-[0_1px_2px_#0f172a0a,0_40px_64px_-32px_#0f172a4d]"
    >
      <Visual {...item} />

      <div className="flex flex-1 flex-col px-4 pb-4 pt-8">
        <h3 className="font-display text-2xl font-bold tracking-tight text-slate-950">{title}</h3>
        <p className="mb-8 mt-3 flex-1 text-[15px] leading-7 text-slate-600">{text}</p>

        <button
          type="button"
          onClick={action}
          className="group/btn flex min-h-14 w-full items-center justify-between gap-3 rounded-full border border-slate-200 py-1.5 pl-6 pr-1.5 text-left text-sm font-semibold text-slate-950 transition-colors duration-300 hover:border-slate-950 hover:bg-slate-950 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-950"
        >
          {cta}
          <span
            aria-hidden="true"
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white group-hover/btn:rotate-45 ${lift}`}
            style={{ background: accent }}
          >
            <ArrowUpRight size={19} />
          </span>
        </button>
      </div>
    </motion.article>
  )
}

export default function CoreFeatures() {
  const reduced = useReducedMotion()

  return (
    <Section
      id="features"
      className="bg-mist"
      title="Three Ways to Transform Your Potential"
      intro="One platform. Multiple opportunities. Endless possibilities."
    >
      <div className="mx-auto grid w-full max-w-md gap-6 lg:max-w-6xl lg:grid-cols-3 lg:gap-7">
        {items.map((item, index) => (
          <FeatureCard key={item.title} item={item} index={index} reduced={reduced} />
        ))}
      </div>
    </Section>
  )
}