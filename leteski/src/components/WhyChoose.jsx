import { motion, useReducedMotion } from 'framer-motion'

import { Section } from './ui'

/* title, text, accent, tint, desktop width, icon path */
const cards = [
  [
    'One Connected Platform',
    'Learn, teach and exchange knowledge within one digital ecosystem.',
    '#6d28d9',
    '#f3edff',
    'lg:col-span-2',
    'M12 8a3 3 0 100-6 3 3 0 000 6zM5 22a3 3 0 100-6 3 3 0 000 6zM19 22a3 3 0 100-6 3 3 0 000 6zM10.5 7.5L6.5 16M13.5 7.5l4 8.5M8 19h8',
  ],
  [
    'Flexible Learning',
    'Explore skills that fit your interests and lifestyle.',
    '#0369a1',
    '#e8f5ff',
    'lg:col-span-1',
    'M12 22a10 10 0 100-20 10 10 0 000 20zM12 6v6l4 2',
  ],
  [
    'Interactive Experiences',
    'Connect with teachers through online learning sessions.',
    '#be123c',
    '#ffebef',
    'lg:col-span-1',
    'M3 6h12v12H3zM15 10l6-3v10l-6-3',
  ],
  [
    'Diverse Opportunities',
    'Discover a wide range of creative, technical and professional subjects.',
    '#047857',
    '#e6fbf1',
    'lg:col-span-2',
    'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  ],
  [
    'Community-Driven Growth',
    'Connect with people who share your passion for learning.',
    '#c2410c',
    '#fff1e3',
    'lg:col-span-2',
    'M9 11a4 4 0 100-8 4 4 0 000 8zM2 21v-1a6 6 0 0112 0v1M16 3.5a4 4 0 010 7.5M18 15a6 6 0 014 5v1',
  ],
  [
    'Knowledge Into Opportunity',
    'Use your existing expertise to explore new possibilities.',
    '#b45309',
    '#fff6da',
    'lg:col-span-1',
    'M3 17l6-6 4 4 8-8M15 7h6v6',
  ],
]

const styles = `
  .why-bento .wb-card {
    --x: 85%;
    --y: 0%;
    position: relative;
    padding: 1.5px;
    border-radius: 28px;
    background:
      radial-gradient(320px circle at var(--x) var(--y), var(--accent), transparent 70%),
      #e5e7eb;
    transition: box-shadow .4s ease;
  }

  .why-bento .wb-card:hover {
    box-shadow: 0 28px 50px -30px var(--accent);
  }

  .why-bento .wb-surface {
    position: relative;
    overflow: hidden;
    height: 100%;
    border-radius: 26.5px;
    background:
      radial-gradient(420px circle at var(--x) var(--y), var(--tint), transparent 75%),
      linear-gradient(160deg, #ffffff 45%, var(--tint) 160%);
  }

  .why-bento .wb-icon {
    color: var(--accent);
    background: var(--tint);
    box-shadow: inset 0 0 0 1px #ffffff, 0 10px 22px -12px var(--accent);
    transition: color .35s, background .35s, transform .35s;
  }

  .why-bento .wb-card:hover .wb-icon {
    color: #ffffff;
    background: var(--accent);
    transform: rotate(-6deg) scale(1.08);
  }

  .why-bento .wb-mark {
    position: absolute;
    right: -28px;
    bottom: -32px;
    color: var(--accent);
    opacity: .07;
    transition: transform .6s ease, opacity .4s;
  }

  .why-bento .wb-card:hover .wb-mark {
    opacity: .13;
    transform: translate(-14px, -12px) rotate(-8deg);
  }

  /* Phone: compact card, solid icon aur side me accent colour */
  @media (max-width: 639px) {
    .why-bento .wb-card {
      border-radius: 20px;
      padding: 1px 1px 1px 5px;
      background: var(--accent);
      box-shadow: 0 12px 24px -18px var(--accent);
    }
    .why-bento .wb-surface {
      border-radius: 16px 19px 19px 16px;
      background: linear-gradient(115deg, #ffffff 35%, var(--tint));
    }
    .why-bento .wb-icon {
      color: #ffffff;
      background: var(--accent);
    }
    .why-bento .wb-mark { display: none; }
  }

  @media (prefers-reduced-motion: reduce) {
    .why-bento * { transition: none !important; }
    .why-bento .wb-card:hover .wb-icon,
    .why-bento .wb-card:hover .wb-mark { transform: none; }
  }
`

function Icon({ d, className }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d={d} />
    </svg>
  )
}

/* Spotlight follows the mouse */
function moveLight(event) {
  const card = event.currentTarget
  const box = card.getBoundingClientRect()

  card.style.setProperty('--x', `${event.clientX - box.left}px`)
  card.style.setProperty('--y', `${event.clientY - box.top}px`)
}

export default function WhyChoose() {
  const reduced = useReducedMotion()

  return (
    <Section
      id="why"
      title="Built for Curious Minds and Ambitious People."
    >
      <style>{styles}</style>

      <ul className="why-bento mx-auto grid w-full max-w-7xl list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5">
        {cards.map(([title, text, color, tint, span, icon], index) => (
          <motion.li
            key={title}
            className={`wb-card min-w-0 ${span}`}
            style={{ '--accent': color, '--tint': tint }}
            onPointerMove={moveLight}
            initial={reduced ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={reduced ? undefined : { y: -6 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.5,
              delay: (index % 3) * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="wb-surface flex items-center gap-4 p-4 sm:min-h-[210px] sm:flex-col sm:items-start sm:justify-between sm:gap-8 sm:p-6 lg:min-h-[260px] lg:p-9">
              <span className="wb-icon grid h-12 w-12 shrink-0 place-items-center rounded-2xl sm:h-14 sm:w-14 lg:h-16 lg:w-16">
                <Icon d={icon} className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8" />
              </span>

              <div className="relative z-10 min-w-0">
                <h3 className="m-0 font-display text-[17px] font-extrabold leading-tight tracking-[-0.025em] text-slate-900 sm:text-[22px] lg:text-[30px]">
                  {title}
                </h3>

                <p className="mb-0 mt-1.5 max-w-[440px] text-[13.5px] leading-snug text-slate-600 sm:mt-3 sm:text-[14px] sm:leading-relaxed lg:text-[16px]">
                  {text}
                </p>
              </div>

              <span className="wb-mark" aria-hidden="true">
                <Icon d={icon} className="h-44 w-44 lg:h-52 lg:w-52" />
              </span>
            </div>
          </motion.li>
        ))}
      </ul>
    </Section>
  )
}