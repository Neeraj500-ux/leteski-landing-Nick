
import {
  motion,
  useReducedMotion,
  useMotionValue,
  useMotionTemplate,
  useSpring,
} from 'framer-motion'

import {
  BookOpen,
  Wallet,
  Repeat,
  ArrowUpRight,
} from 'lucide-react'

import { Section, go, jump } from './ui'

const items = [
  {
    Icon: BookOpen,
    title: 'Learn New Skills',
    text: 'Explore subjects that match your interests, connect with instructors and develop practical skills through online courses and interactive sessions.',
    cta: 'Explore Skills',
    action: () => jump('skills'),
    accent: '#7c3aed',
    dark: '#5b21b6',
    tint: '#f5f0ff',
  },
  {
    Icon: Wallet,
    title: 'Teach & Earn',
    text: 'Turn your experience and expertise into earning opportunities. Share your knowledge, conduct online sessions and connect with people who want to learn from you.',
    cta: 'Start Teaching',
    action: () => go('Becoming an Instructor'),
    accent: '#d97706',
    dark: '#92400e',
    tint: '#fff7e8',
  },
  {
    Icon: Repeat,
    title: 'Exchange Your Skills',
    text: 'Teach something you know in exchange for learning something new. Discover the power of collaborative, knowledge-driven learning.',
    cta: 'Explore Skill Exchange',
    action: () => jump('exchange'),
    accent: '#0284c7',
    dark: '#075985',
    tint: '#eef8ff',
  },
]

const spring = {
  stiffness: 160,
  damping: 26,
}

const ease = [0.22, 1, 0.36, 1]

/* ==============================
   PREMIUM CTA BUTTON
============================== */

function FeatureButton({ item, index, reduced }) {
  const { cta, action, accent, dark } = item

  return (
    <motion.button
      type="button"
      onClick={action}
      whileTap={reduced ? undefined : { scale: 0.97 }}
      className="
        group/btn relative isolate
        flex min-h-[48px] w-full
        items-center justify-between gap-3
        overflow-hidden rounded-[14px]
        border border-white/20
        py-1.5 pl-4 pr-1.5
        text-left text-[13px] font-semibold
        tracking-[0.01em] text-white
        transition-shadow duration-500
        focus-visible:outline
        focus-visible:outline-2
        focus-visible:outline-offset-4
        sm:text-sm
        lg:min-h-[54px] lg:rounded-[16px] lg:pl-5
      "
      style={{
        background: `linear-gradient(
          110deg,
          ${dark},
          ${accent}
        )`,
        boxShadow: `
          0 8px 20px -8px ${accent}90,
          inset 0 1px 0 #ffffff30
        `,
        outlineColor: accent,
      }}
    >
      {/* Glass surface */}
      <span
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 -z-10
          bg-gradient-to-b
          from-white/15 via-transparent to-black/10
        "
      />

      {/* Animated button shine */}
      {!reduced && (
        <motion.span
          aria-hidden="true"
          initial={{ x: '-150%' }}
          animate={{ x: ['-150%', '450%'] }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            repeatDelay: 5,
            delay: index * 0.7,
            ease: 'easeInOut',
          }}
          className="
            pointer-events-none absolute
            inset-y-0 left-0 w-1/3
            -skew-x-12
            bg-gradient-to-r
            from-transparent via-white/25 to-transparent
          "
        />
      )}

      {/* Hover highlight */}
      <span
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 -z-10
          bg-white/10 opacity-0
          transition-opacity duration-300
          group-hover/btn:opacity-100
        "
      />

      {/* Button label */}
      <span className="relative z-10 min-w-0">
        {cta}
      </span>

      {/* Premium glass arrow */}
      <span
        aria-hidden="true"
        className="
          relative z-10 flex h-9 w-9 shrink-0
          items-center justify-center
          overflow-hidden rounded-[10px]
          border border-white/25
          bg-white/15 backdrop-blur-md
          transition-all duration-500
          group-hover/btn:rounded-full
          group-hover/btn:bg-white
          motion-reduce:transition-none
          lg:h-10 lg:w-10
        "
      >
        <ArrowUpRight
          size={19}
          strokeWidth={1.9}
          className="
            absolute text-white
            transition-all duration-300
            group-hover/btn:-translate-y-2
            group-hover/btn:translate-x-2
            group-hover/btn:opacity-0
            motion-reduce:transition-none
          "
        />

        <ArrowUpRight
          size={19}
          strokeWidth={1.9}
          className="
            absolute translate-y-2 -translate-x-2
            opacity-0
            transition-all duration-300
            group-hover/btn:translate-x-0
            group-hover/btn:translate-y-0
            group-hover/btn:opacity-100
            motion-reduce:transition-none
          "
          style={{ color: accent }}
        />
      </span>
    </motion.button>
  )
}

/* ==============================
   ANIMATED FEATURE ICON
============================== */

function FeatureIcon({ item, index, reduced }) {
  const { Icon, accent, dark } = item

  return (
    <div className="relative shrink-0" aria-hidden="true">

      {/* Soft animated halo */}
      <motion.div
        animate={
          reduced
            ? {}
            : {
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.65, 0.3],
              }
        }
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: index * 0.4,
        }}
        className="
          pointer-events-none absolute -inset-1
          rounded-[20px] blur-md
        "
        style={{
          background: `${accent}35`,
        }}
      />

      {/* Floating icon */}
      <motion.div
        animate={
          reduced
            ? {}
            : {
                y: [0, -3, 0],
                rotate: [0, -3, 0, 3, 0],
              }
        }
        transition={{
          duration: 5,
          repeat: Infinity,
          delay: index * 0.5,
          ease: 'easeInOut',
        }}
        className="
          relative flex h-[50px] w-[50px]
          items-center justify-center
          overflow-hidden rounded-[17px]
          text-white
          sm:h-14 sm:w-14
          lg:h-16 lg:w-16 lg:rounded-[21px]
        "
        style={{
          background: `linear-gradient(
            145deg,
            ${accent},
            ${dark}
          )`,
          boxShadow: `
            inset 0 1px 1px #ffffff80,
            inset 0 -3px 5px #00000012,
            0 10px 22px -8px ${accent}90
          `,
        }}
      >
        <Icon
          size={27}
          strokeWidth={1.65}
          className="relative z-10"
        />

        {/* Glass reflection */}
        <span
          className="
            pointer-events-none absolute
            inset-x-0 top-0 h-1/2
            rounded-t-[20px]
            bg-gradient-to-b
            from-white/25 to-transparent
          "
        />

        {/* Moving light reflection */}
        {!reduced && (
          <motion.span
            initial={{ x: -70 }}
            animate={{ x: [-70, 90] }}
            transition={{
              duration: 1.4,
              repeat: Infinity,
              repeatDelay: 4,
              delay: index * 0.6,
            }}
            className="
              pointer-events-none absolute
              inset-y-0 w-5 rotate-12
              bg-white/30 blur-sm
            "
          />
        )}
      </motion.div>
    </div>
  )
}

/* ==============================
   PREMIUM FEATURE CARD
============================== */

function FeatureCard({ item, index, reduced }) {
  const { title, text, accent, tint } = item

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const x = useSpring(mouseX, spring)
  const y = useSpring(mouseY, spring)

  const spotlight = useMotionTemplate`
    radial-gradient(
      280px circle at ${x}px ${y}px,
      ${accent}15,
      transparent 80%
    )
  `

  function handleMouseMove(e) {
    if (reduced) return

    const rect = e.currentTarget.getBoundingClientRect()

    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
  }

  return (
    <motion.article
      initial={
        reduced
          ? false
          : {
              opacity: 0,
              y: 28,
              scale: 0.97,
            }
      }
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      viewport={{
        once: true,
        amount: 0.1,
      }}
      transition={{
        duration: reduced ? 0 : 0.75,
        delay: reduced ? 0 : index * 0.12,
        ease,
      }}
      onMouseMove={handleMouseMove}
      className="
        group relative isolate
        flex min-w-0 flex-col
        overflow-hidden rounded-[24px]
        border border-slate-200/80 bg-white
        p-4
        shadow-[0_4px_8px_#0f172a03,0_20px_40px_-25px_#0f172a25]
        transition-all duration-500
        hover:shadow-[0_25px_60px_-25px_#0f172a35]
        motion-safe:lg:hover:-translate-y-1
        sm:p-6
        lg:rounded-[30px] lg:p-7
      "
    >
      {/* Premium gradient surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: `linear-gradient(
            145deg,
            #ffffff 30%,
            ${tint}90 100%
          )`,
        }}
      />

      {/* Interactive spotlight */}
      {!reduced && (
        <motion.div
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-0 -z-10
            hidden opacity-0
            transition-opacity duration-500
            group-hover:opacity-100 lg:block
          "
          style={{
            background: spotlight,
          }}
        />
      )}

      {/* Animated ambient glow */}
      <motion.div
        aria-hidden="true"
        animate={
          reduced
            ? {}
            : {
                scale: [1, 1.3, 1],
                x: [0, -20, 0],
                y: [0, 20, 0],
              }
        }
        transition={{
          duration: 8,
          repeat: Infinity,
          delay: index * 0.7,
          ease: 'easeInOut',
        }}
        className="
          pointer-events-none absolute
          -right-16 -top-16 -z-10
          h-48 w-48 rounded-full blur-[60px]
        "
        style={{
          background: `${accent}18`,
        }}
      />

      {/* Animated gradient border */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          inset-x-6 top-0 h-[2px]
          overflow-hidden rounded-full
        "
        style={{
          background: `${accent}12`,
        }}
      >
        <motion.div
          animate={
            reduced
              ? {}
              : {
                  x: ['-100%', '300%'],
                }
          }
          transition={{
            duration: 3,
            repeat: Infinity,
            repeatDelay: 2,
            delay: index * 0.8,
            ease: 'easeInOut',
          }}
          className="h-full w-1/3"
          style={{
            background: `linear-gradient(
              90deg,
              transparent,
              ${accent},
              transparent
            )`,
          }}
        />
      </div>

      {/* Left icon + heading */}
      <div className="relative flex items-center gap-3 sm:gap-4">
        <FeatureIcon
          item={item}
          index={index}
          reduced={reduced}
        />

        <h3
          className="
            min-w-0 font-display
            text-[19px] font-bold
            leading-[1.25]
            tracking-[-0.035em]
            text-slate-950
            sm:text-[23px]
            lg:text-[24px]
          "
        >
          {title}
        </h3>
      </div>

      {/* Description */}
      <p
        className="
          mb-5 mt-4 flex-1
          text-[14px] font-normal
          leading-[1.85] text-slate-600
          sm:text-[15px]
          lg:mb-7 lg:mt-6
        "
      >
        {text}
      </p>

      {/* Minimal gradient divider */}
      <div
        aria-hidden="true"
        className="mb-4 h-px w-full"
        style={{
          background: `linear-gradient(
            90deg,
            ${accent}25,
            ${accent}08,
            transparent
          )`,
        }}
      />

      {/* CTA */}
      <FeatureButton
        item={item}
        index={index}
        reduced={reduced}
      />
    </motion.article>
  )
}

/* ==============================
   MAIN CORE FEATURES SECTION
============================== */

export default function CoreFeatures() {
  const reduced = useReducedMotion()

  return (
    <Section
      id="features"
      className="bg-mist"
      title="Three Ways to Transform Your Potential"
      intro="One platform. Multiple opportunities. Endless possibilities."
    >
      <div
        className="
          mx-auto grid w-full max-w-xl
          grid-cols-1 gap-3
          sm:gap-5
          lg:max-w-7xl
          lg:grid-cols-3 lg:gap-6
        "
      >
        {items.map((item, index) => (
          <FeatureCard
            key={item.title}
            item={item}
            index={index}
            reduced={reduced}
          />
        ))}
      </div>
    </Section>
  )
}
