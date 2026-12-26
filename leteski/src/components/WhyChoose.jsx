
import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useInView,
  useReducedMotion,
} from 'framer-motion'

import { Section } from './ui'

const rows = [
  [
    'One Connected Platform',
    'Learn, teach and exchange knowledge within one digital ecosystem.',
    '#6d28d9',
    '#f5f0ff',
  ],
  [
    'Flexible Learning',
    'Explore skills that fit your interests and lifestyle.',
    '#0369a1',
    '#eff8ff',
  ],
  [
    'Interactive Experiences',
    'Connect with instructors through online learning sessions.',
    '#be123c',
    '#fff1f4',
  ],
  [
    'Diverse Opportunities',
    'Discover a wide range of creative, technical and professional subjects.',
    '#047857',
    '#ecfdf5',
  ],
  [
    'Community-Driven Growth',
    'Connect with people who share your passion for learning.',
    '#c2410c',
    '#fff7ed',
  ],
  [
    'Knowledge Into Opportunity',
    'Use your existing expertise to explore new possibilities.',
    '#b45309',
    '#fffbeb',
  ],
]

const ease = [0.22, 1, 0.36, 1]

/* =====================================
   PREMIUM ANIMATION STYLES
===================================== */

const styles = `
  .why-premium {
    --why-ease: cubic-bezier(0.22, 1, 0.36, 1);
  }

  .why-premium .wp-card {
    position: relative;
    isolation: isolate;
    min-width: 0;
    overflow: hidden;
    padding: 1.5px;
    border-radius: 17px;
    background: #e2e8f0;
    transition:
      background .6s var(--why-ease),
      box-shadow .6s var(--why-ease);
    box-shadow: 0 10px 30px -22px #0f172a30;
  }

  .why-premium .wp-card.is-active {
    background: var(--accent);
    box-shadow: 0 20px 40px -24px var(--accent);
  }

  /* Animated border */

  .why-premium .wp-border {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 220%;
    aspect-ratio: 1;
    pointer-events: none;
    opacity: 0;
    background: conic-gradient(
      transparent 0deg,
      transparent 160deg,
      var(--accent) 220deg,
      #ffffff 280deg,
      var(--accent) 320deg,
      transparent 360deg
    );
    transform: translate(-50%, -50%);
    transition: opacity .6s;
  }

  .why-premium .is-active .wp-border {
    opacity: 1;
  }

  .why-premium .is-live .wp-border {
    animation: wp-spin 6s linear infinite;
  }

  /* Main surface */

  .why-premium .wp-surface {
    position: relative;
    isolation: isolate;
    overflow: hidden;
    height: 100%;
    border-radius: 15.5px;
    background: #ffffff;
  }

  .why-premium .wp-tint {
    position: absolute;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    background: linear-gradient(
      115deg,
      var(--tint),
      #ffffff 75%
    );
    opacity: 0;
    transition: opacity .7s var(--why-ease);
  }

  .why-premium .is-active .wp-tint {
    opacity: 1;
  }

  /* Left accent */

  .why-premium .wp-accent {
    position: absolute;
    top: 18px;
    bottom: 18px;
    left: 0;
    width: 3px;
    border-radius: 0 6px 6px 0;
    background: var(--accent);
    transform: scaleY(.3);
    opacity: .35;
    transition:
      transform .7s var(--why-ease),
      opacity .5s;
  }

  .why-premium .is-active .wp-accent {
    transform: scaleY(1);
    opacity: 1;
  }

  /* Typography */

  .why-premium .wp-title {
    color: #0f172a;
    overflow-wrap: anywhere;
    transition: color .5s;
  }

  .why-premium .is-active .wp-title {
    color: var(--accent);
  }

  .why-premium .wp-line {
    display: block;
    width: 100%;
    height: 3px;
    border-radius: 20px;
    background: linear-gradient(
      90deg,
      var(--accent),
      transparent
    );
    transform-origin: left;
    transform: scaleX(.15);
    opacity: .5;
    transition:
      transform .8s var(--why-ease),
      opacity .5s;
  }

  .why-premium .is-active .wp-line {
    transform: scaleX(1);
    opacity: 1;
  }

  /* Decorative orbit rings */

  .why-premium .wp-orbit {
    position: absolute;
    top: 50%;
    right: -100px;
    width: 280px;
    height: 280px;
    border: 1px solid var(--accent);
    border-radius: 50%;
    pointer-events: none;
    opacity: .05;
    transform: translateY(-50%);
    transition:
      transform 1s var(--why-ease),
      opacity .7s;
  }

  .why-premium .wp-orbit:nth-child(2) {
    right: -130px;
    width: 340px;
    height: 340px;
  }

  .why-premium .wp-orbit:nth-child(3) {
    right: -160px;
    width: 400px;
    height: 400px;
  }

  .why-premium .is-active .wp-orbit {
    opacity: .13;
    transform: translateY(-50%) translateX(-20px);
  }

  /* Liquid ambient light */

  .why-premium .wp-glow {
    position: absolute;
    right: -50px;
    top: -80px;
    width: 240px;
    height: 240px;
    border-radius: 50%;
    background: var(--accent);
    filter: blur(65px);
    opacity: 0;
    pointer-events: none;
  }

  .why-premium .is-live .wp-glow {
    animation: wp-glow 7s ease-in-out infinite;
  }

  /* Moving glass reflection */

  .why-premium .wp-shine {
    position: absolute;
    inset-block: 0;
    left: 0;
    width: 35%;
    pointer-events: none;
    background: linear-gradient(
      90deg,
      transparent,
      #ffffffaa,
      transparent
    );
    opacity: 0;
  }

  .why-premium .is-live .wp-shine {
    animation: wp-shine 5s ease-in-out infinite;
  }

  /* Floating particles */

  .why-premium .wp-particle {
    position: absolute;
    bottom: 0;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: var(--accent);
    opacity: 0;
    pointer-events: none;
  }

  .why-premium .is-live .wp-particle {
    animation: wp-particle 4s ease-out infinite;
  }

  @keyframes wp-spin {
    from {
      transform: translate(-50%, -50%) rotate(0deg);
    }
    to {
      transform: translate(-50%, -50%) rotate(360deg);
    }
  }

  @keyframes wp-glow {
    0%, 100% {
      transform: translate(0, 0) scale(1);
      opacity: .06;
    }
    50% {
      transform: translate(-40px, 30px) scale(1.3);
      opacity: .14;
    }
  }

  @keyframes wp-shine {
    0% {
      transform: translateX(-150%) skewX(-15deg);
      opacity: 0;
    }
    12% {
      opacity: .7;
    }
    45%, 100% {
      transform: translateX(450%) skewX(-15deg);
      opacity: 0;
    }
  }

  @keyframes wp-particle {
    0% {
      transform: translate(0, 0) scale(.5);
      opacity: 0;
    }
    30% {
      opacity: .5;
    }
    100% {
      transform: translate(15px, -140px) scale(1);
      opacity: 0;
    }
  }

  /* =====================================
     PREMIUM DESKTOP DESIGN
  ===================================== */

  @media (min-width: 1024px) {
    .why-premium .wp-card {
      border-radius: 26px;
    }

    .why-premium .wp-surface {
      border-radius: 24.5px;
    }

    .why-premium .wp-card.is-active {
      box-shadow:
        0 24px 50px -28px var(--accent),
        0 4px 16px -12px var(--accent);
    }

    .why-premium .wp-accent {
      top: 24px;
      bottom: 24px;
      width: 4px;
    }

    .why-premium .wp-heading {
      transition: transform .7s var(--why-ease);
    }

    .why-premium .is-active .wp-heading {
      transform: translateX(5px);
    }

    .why-premium .wp-description {
      transition:
        transform .7s var(--why-ease),
        color .5s;
    }

    .why-premium .is-active .wp-description {
      transform: translateX(4px);
      color: #0f172a;
    }

    .why-premium .wp-divider {
      transform: scaleY(.5);
      opacity: .5;
      transition:
        transform .7s var(--why-ease),
        opacity .5s;
    }

    .why-premium .is-active .wp-divider {
      transform: scaleY(1);
      opacity: 1;
    }
  }

  /* Mobile optimization */

  @media (max-width: 639px) {
    .why-premium .wp-orbit {
      display: none;
    }

    .why-premium .wp-glow {
      width: 140px;
      height: 140px;
      filter: blur(30px);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .why-premium *,
    .why-premium *::before,
    .why-premium *::after {
      animation: none !important;
      transition: none !important;
    }

    .why-premium .wp-heading,
    .why-premium .wp-description {
      transform: none !important;
    }
  }
`

/* =====================================
   INDIVIDUAL FEATURE CARD
===================================== */

function FeatureCard({
  item,
  index,
  active,
  live,
  reduced,
  onHover,
  onLeave,
}) {
  const [title, text, color, tint] = item

  const ref = useRef(null)

  const visible = useInView(ref, {
    amount: 0.1,
  })

  const animate = active && live && visible

  return (
    <motion.li
      ref={ref}
      initial={
        reduced
          ? false
          : {
              opacity: 0,
              y: 22,
            }
      }
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.1,
      }}
      transition={{
        duration: reduced ? 0 : 0.65,
        delay: reduced ? 0 : (index % 3) * 0.07,
        ease,
      }}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') {
          onHover()
        }
      }}
      onPointerLeave={onLeave}
      className={`
        wp-card
        ${active ? 'is-active' : ''}
        ${animate ? 'is-live' : ''}
      `}
      style={{
        '--accent': color,
        '--tint': tint,
      }}
    >
      {/* Animated gradient border */}
      <span
        aria-hidden="true"
        className="wp-border"
      />

      <div className="wp-surface">

        {/* Soft gradient background */}
        <span
          aria-hidden="true"
          className="wp-tint"
        />

        {/* Decorative desktop rings */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            inset-0 -z-10 hidden
            overflow-hidden lg:block
          "
        >
          <span className="wp-orbit" />
          <span className="wp-orbit" />
          <span className="wp-orbit" />
        </div>

        {/* Live effects */}
        {animate && (
          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              inset-0 -z-10 overflow-hidden
            "
          >
            <span className="wp-glow" />

            <span className="wp-shine" />

            {[0, 1, 2].map((n) => (
              <span
                key={n}
                className="wp-particle"
                style={{
                  right: `${8 + n * 12}%`,
                  animationDelay: `${n * 0.9}s`,
                }}
              />
            ))}
          </div>
        )}

        {/* Animated left accent */}
        <span
          aria-hidden="true"
          className="wp-accent"
        />

        {/* Responsive content */}
        <div
          className="
            relative grid min-w-0
            grid-cols-1 gap-2.5
            px-4 py-4

            sm:gap-4
            sm:px-6 sm:py-6

            md:grid-cols-[minmax(0,1fr)_1px_minmax(0,1fr)]
            md:items-center md:gap-6

            lg:min-h-[140px]
            lg:grid-cols-[minmax(0,1.05fr)_1px_minmax(0,1fr)]
            lg:gap-10 lg:px-10 lg:py-8

            xl:min-h-[152px]
            xl:gap-14 xl:px-12
          "
        >
          {/* Heading */}
          <div className="wp-heading min-w-0">
            <h3
              className="
                wp-title m-0
                font-display
                text-[19px] font-extrabold
                leading-[1.3]
                tracking-[-0.035em]

                sm:text-[24px]

                lg:text-[30px]
                lg:leading-[1.15]
                lg:tracking-[-0.045em]

                xl:text-[34px]
              "
            >
              {title}
            </h3>

            {/* Animated underline */}
            <div
              className="
                mt-2.5 max-w-[120px]
                sm:mt-3
                lg:mt-4 lg:max-w-[180px]
              "
            >
              <span
                aria-hidden="true"
                className="wp-line"
              />
            </div>
          </div>

          {/* Elegant vertical divider */}
          <span
            aria-hidden="true"
            className="
              wp-divider hidden
              h-12 w-px
              origin-center md:block
              lg:h-20
            "
            style={{
              background: `linear-gradient(
                180deg,
                transparent,
                ${color}50,
                transparent
              )`,
            }}
          />

          {/* Description */}
          <p
            className="
              wp-description
              m-0 min-w-0 break-words
              text-[13px]
              leading-[1.75]
              text-slate-600

              sm:text-[15px]

              lg:max-w-[450px]
              lg:text-[17px]
              lg:leading-[1.85]

              xl:text-[18px]
            "
          >
            {text}
          </p>
        </div>
      </div>
    </motion.li>
  )
}

/* =====================================
   MAIN WHY CHOOSE SECTION
===================================== */

export default function WhyChoose() {
  const reduced = useReducedMotion()

  const panelRef = useRef(null)

  const inView = useInView(panelRef, {
    amount: 0.05,
  })

  const [active, setActive] = useState(0)
  const [hovered, setHovered] = useState(null)

  const selected = hovered ?? active

  const live = inView && !reduced

  /* Automatic color-changing spotlight */
  useEffect(() => {
    if (!live || hovered !== null) return

    const timer = setInterval(() => {
      setActive((previous) => (
        (previous + 1) % rows.length
      ))
    }, 2800)

    return () => clearInterval(timer)
  }, [live, hovered])

  return (
    <Section
      id="why"
      title="Built for Curious Minds and Ambitious People."
    >
      <style>{styles}</style>

      <div
        ref={panelRef}
        className="
          why-premium
          relative isolate mx-auto
          w-full max-w-6xl
          min-w-0 overflow-hidden

          rounded-[22px]
          border border-violet-100
          bg-gradient-to-br
          from-violet-50
          via-white
          to-amber-50

          p-2.5
          shadow-[0_25px_60px_-35px_#7c3aed40]

          sm:rounded-[30px] sm:p-5

          lg:max-w-7xl
          lg:rounded-[36px]
          lg:p-8

          xl:p-10
        "
      >
        {/* Ambient panel lighting */}
        <span
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -left-24 -top-24 -z-10
            h-64 w-64 rounded-full
            bg-violet-200/30 blur-3xl
            lg:h-96 lg:w-96
          "
        />

        <span
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -bottom-24 -right-24 -z-10
            h-64 w-64 rounded-full
            bg-amber-200/30 blur-3xl
            lg:h-96 lg:w-96
          "
        />

        {/* Segmented animated progress */}
        <div
          aria-hidden="true"
          className="
            mb-3 flex gap-1.5
            sm:mb-5
            lg:mb-7 lg:gap-2
          "
        >
          {rows.map((item, index) => (
            <div
              key={item[0]}
              className="
                relative h-[3px] flex-1
                overflow-hidden rounded-full
                bg-slate-200/80
                lg:h-1
              "
            >
              <motion.span
                initial={false}
                animate={{
                  scaleX: index <= selected ? 1 : 0,
                  opacity: index === selected ? 1 : 0.5,
                }}
                transition={{
                  duration: reduced ? 0 : 0.65,
                  ease,
                }}
                className="
                  block h-full w-full
                  origin-left rounded-full
                "
                style={{
                  background: item[2],
                }}
              />
            </div>
          ))}
        </div>

        {/* Premium feature list */}
        <ul
          className="
            m-0 grid list-none
            grid-cols-1 gap-2.5 p-0
            sm:gap-3
            lg:gap-4
            xl:gap-5
          "
        >
          {rows.map((item, index) => (
            <FeatureCard
              key={item[0]}
              item={item}
              index={index}
              active={selected === index}
              live={live}
              reduced={reduced}
              onHover={() => setHovered(index)}
              onLeave={() => setHovered(null)}
            />
          ))}
        </ul>
      </div>
    </Section>
  )
}
