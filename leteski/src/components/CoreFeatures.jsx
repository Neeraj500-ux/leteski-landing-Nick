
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
    tint: '#f5f0ff',
  },
  {
    Icon: Wallet,
    title: 'Teach & Earn',
    text: 'Turn your experience and expertise into earning opportunities. Share your knowledge, conduct online sessions and connect with people who want to learn from you.',
    cta: 'Start Teaching',
    action: () => go('Becoming an Instructor'),
    accent: '#d97706',
    tint: '#fff7e8',
  },
  {
    Icon: Repeat,
    title: 'Exchange Your Skills',
    text: 'Teach something you know in exchange for learning something new. Discover the power of collaborative, knowledge-driven learning.',
    cta: 'Explore Skill Exchange',
    action: () => jump('exchange'),
    accent: '#0284c7',
    tint: '#eef8ff',
  },
]

const spring = {
  stiffness: 150,
  damping: 25,
}

function FeatureCard({ item, index, reduced }) {
  const {
    Icon,
    title,
    text,
    cta,
    action,
    accent,
    tint,
  } = item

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
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMouseMove}
      className="
        group relative isolate flex min-w-0 flex-col
        overflow-hidden rounded-[24px]
        border border-slate-200/80 bg-white
        p-4
        shadow-[0_4px_8px_#0f172a03,0_20px_40px_-25px_#0f172a25]
        transition-shadow duration-500
        hover:shadow-[0_25px_60px_-25px_#0f172a35]
        sm:p-6
        lg:rounded-[30px] lg:p-7
      "
    >
      {/* Premium gradient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: `linear-gradient(
            145deg,
            #ffffff 30%,
            ${tint}80 100%
          )`,
        }}
      />

      {/* Interactive mouse-follow spotlight */}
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

      {/* Animated gradient top border */}
      <div
        aria-hidden="true"
        className="absolute inset-x-6 top-0 h-px overflow-hidden"
        style={{
          background: `${accent}15`,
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

      {/* Left icon and heading */}
      <div className="relative flex items-center gap-3 sm:gap-4">
        <div className="relative shrink-0">

          {/* Soft animated icon halo */}
          <motion.div
            aria-hidden="true"
            animate={
              reduced
                ? {}
                : {
                    scale: [1, 1.18, 1],
                    opacity: [0.3, 0.65, 0.3],
                  }
            }
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="
              absolute -inset-1
              rounded-[20px] blur-md
            "
            style={{
              background: `${accent}35`,
            }}
          />

          {/* Floating premium icon */}
          <motion.div
            aria-hidden="true"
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
                ${accent}b0,
                ${accent}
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

            {/* Glass highlight */}
            <div
              className="
                pointer-events-none absolute
                inset-x-0 top-0 h-1/2
                rounded-t-[20px]
                bg-gradient-to-b
                from-white/20 to-transparent
              "
            />

            {/* Moving light reflection */}
            <motion.div
              initial={{ x: -70 }}
              animate={
                reduced
                  ? {}
                  : {
                      x: [-70, 90],
                    }
              }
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
          </motion.div>
        </div>

        {/* Heading */}
        <h3
          className="
            min-w-0 font-display
            text-[19px] font-bold
            leading-[1.25] tracking-[-0.035em]
            text-slate-950
            sm:text-[23px] lg:text-[24px]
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

      {/* Premium CTA button */}
      <motion.button
        type="button"
        onClick={action}
        whileTap={
          reduced
            ? undefined
            : { scale: 0.97 }
        }
        className="
          group/btn relative flex
          min-h-[48px] w-full
          items-center justify-between gap-2
          overflow-hidden rounded-[13px]
          border py-1.5 pl-4 pr-1.5
          text-left text-[13px] font-semibold
          transition-all duration-500
          focus-visible:outline
          focus-visible:outline-2
          focus-visible:outline-offset-4
          sm:text-sm
          lg:min-h-[54px] lg:rounded-[16px]
        "
        style={{
          background: `${accent}08`,
          borderColor: `${accent}20`,
          color: accent,
        }}
      >
        {/* Animated hover fill */}
        <span
          aria-hidden="true"
          className="
            absolute inset-0 origin-left scale-x-0
            transition-transform duration-500 ease-out
            group-hover/btn:scale-x-100
            motion-reduce:transition-none
          "
          style={{
            background: `linear-gradient(
              110deg,
              ${accent},
              ${accent}dd
            )`,
          }}
        />

        {/* Button text */}
        <span
          className="
            relative z-10
            transition-colors duration-300
            group-hover/btn:text-white
          "
        >
          {cta}
        </span>

        {/* Animated arrow */}
        <span
          aria-hidden="true"
          className="
            relative z-10 flex h-9 w-9 shrink-0
            items-center justify-center
            rounded-[10px] text-white
            transition-all duration-500
            group-hover/btn:rounded-full
            group-hover/btn:rotate-6
            motion-reduce:transition-none
            lg:h-10 lg:w-10
          "
          style={{
            backgroundColor: accent,
          }}
        >
          <ArrowUpRight
            size={19}
            strokeWidth={1.8}
            className="
              transition-transform duration-500
              group-hover/btn:-translate-y-0.5
              group-hover/btn:translate-x-0.5
              motion-reduce:transition-none
            "
          />
        </span>
      </motion.button>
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
      <div
        className="
          mx-auto grid w-full max-w-xl
          grid-cols-1 gap-3
          sm:gap-5
          lg:max-w-7xl lg:grid-cols-3 lg:gap-6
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
