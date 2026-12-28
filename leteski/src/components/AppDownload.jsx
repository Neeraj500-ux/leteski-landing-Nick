import { useEffect, useRef, useState } from 'react'
import { ArrowRight, GraduationCap, Repeat2, Smartphone, Video } from 'lucide-react'
import { Section } from './ui'

export const PLAY_URL = 'https://play.google.com/store/search?q=Leteski&c=apps' // replace with the app listing URL

const features = [
  ['Live Classes', 'Learn in real time', '#be123c', Video],
  ['Skill Exchange', 'You teach, you learn', '#047857', Repeat2],
  ['Teach Online', 'Share your expertise', '#b45309', GraduationCap],
]
const headline = 'Your Next Opportunity Fits in Your Pocket.'.split(' ')
const motto = ['Learn From Anywhere.', 'Teach Anywhere.', 'Grow Everywhere.']

// CSS animations: framer-motion se halki, isliye phone par smooth
const css = `
@keyframes ad-rise { from { opacity: 0; transform: translateY(24px) } }
@keyframes ad-pop { from { opacity: 0; transform: translateX(20px) scale(.7) } }
@keyframes ad-float { 50% { transform: translateY(-10px) } }
@keyframes ad-spin { to { transform: translate(-50%,-50%) rotate(360deg) } }
@keyframes ad-ping { from { opacity: .7 } to { transform: scale(2); opacity: 0 } }
@keyframes ad-shine { 0% { left: -30% } 45%,100% { left: 130% } }
.ad-wait .ad-rise { opacity: 0 }
.ad-show .ad-rise { animation: ad-rise .7s cubic-bezier(.22,1,.36,1) both }
.ad-pop { animation: ad-pop .35s ease both }
.ad-float { animation: ad-float 5s ease-in-out infinite }
.ad-spin { animation: ad-spin 18s linear infinite }
.ad-ping { animation: ad-ping 2.4s ease-out infinite }
.ad-shine { animation: ad-shine 3.4s ease-in-out infinite }
.ad-wait :is(.ad-float,.ad-spin,.ad-ping,.ad-shine) { animation-play-state: paused }
@media (prefers-reduced-motion: reduce) {
  .ad-wait .ad-rise { opacity: 1 }
  .ad-show .ad-rise, .ad-pop, .ad-float, .ad-spin, .ad-ping, .ad-shine { animation: none }
  .ad-ping, .ad-shine { display: none }
}
`

const delay = (s) => ({ animationDelay: `${s}s` })

// seen: ek baar dikh gaya, visible: abhi screen par hai
function useVisible() {
  const ref = useRef(null)
  const [state, setState] = useState({ visible: false, seen: false })
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setState((s) => ({ visible: entry.isIntersecting, seen: s.seen || entry.isIntersecting })),
      { threshold: 0.15 },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return [ref, state]
}

function Phone() {
  const [ref, { visible, seen }] = useVisible()
  const device = useRef(null)
  const [active, setActive] = useState(0)
  const [name, , tone, ActiveIcon] = features[active]

  useEffect(() => {
    if (!visible || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setTimeout(() => setActive((i) => (i + 1) % features.length), 2600)
    return () => clearTimeout(timer)
  }, [active, visible])

  // Mouse ki taraf 3D tilt (touch par band)
  const tilt = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    device.current.style.transform = `rotateX(${-y * 18}deg) rotateY(${x * 30}deg)`
  }
  const reset = () => { device.current.style.transform = '' }

  return (
    <div ref={ref} onPointerMove={tilt} onPointerLeave={reset} className={`${visible ? '' : 'ad-wait'} ${seen ? 'ad-show' : ''} relative mx-auto w-full max-w-[300px] py-6 [perspective:1000px]`}>
      <div aria-hidden="true" className="absolute inset-4 rounded-full opacity-30 transition-colors duration-700" style={{ background: `radial-gradient(circle, ${tone}, transparent 70%)` }} />
      {[0, 1].map((n) => (
        <div key={n} aria-hidden="true" className={`ad-spin absolute left-1/2 top-1/2 aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-violet-300 ${n ? 'w-[78%] [animation-direction:reverse]' : 'w-full'}`}>
          <span className="absolute -top-1.5 left-1/2 h-3 w-3 rounded-full" style={{ background: tone }} />
        </div>
      ))}

      <div className="ad-rise">
        <div ref={device} className="transition-transform duration-300">
          <div className="ad-float relative mx-auto w-[min(14rem,74vw)] rounded-[2.8rem] bg-slate-950 p-2.5 shadow-[0_40px_70px_-25px_#1e1b4b99] ring-1 ring-slate-700">
            <div className="relative flex min-h-[420px] flex-col overflow-hidden rounded-[2.3rem] bg-white text-left">
              <span aria-hidden="true" className="absolute left-1/2 top-2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-slate-950" />

              <div className="relative flex flex-col items-center overflow-hidden bg-gradient-to-br from-violet-600 to-indigo-700 px-4 pb-6 pt-12 text-white">
                {[0, 1].map((n) => (
                  <span key={n} aria-hidden="true" style={delay(n * 1.2)} className="ad-ping absolute top-12 h-16 w-16 rounded-2xl border-2 border-white/60" />
                ))}
                <img src="/logo.png" alt="Leteski app icon" width="64" height="64" loading="lazy" decoding="async" className="relative h-16 w-16 rounded-2xl bg-white shadow-lg" />
                <span className="mt-3 text-lg font-extrabold">Leteski</span>
              </div>

              <ul className="space-y-2.5 p-3">
                {features.map(([title, text, color, Icon], i) => {
                  const on = i === active
                  return (
                    <li key={title}>
                      <button type="button" aria-pressed={on} onClick={() => setActive(i)} style={on ? { background: color } : undefined} className={`flex w-full items-center gap-2.5 rounded-2xl p-2.5 text-left ring-1 ring-slate-100 transition duration-500 active:scale-95 ${on ? 'scale-105 text-white' : 'bg-slate-50 text-slate-900'}`}>
                        <Icon aria-hidden="true" size={20} className="shrink-0" style={{ color: on ? '#fff' : color }} />
                        <span className="min-w-0">
                          <span className="block text-sm font-bold">{title}</span>
                          <span className={`block text-xs ${on ? 'text-white/90' : 'text-slate-500'}`}>{text}</span>
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
              <span aria-hidden="true" className="mx-auto mb-2 mt-auto h-1 w-20 rounded-full bg-slate-300" />
            </div>
          </div>
        </div>
      </div>

      <div key={name} aria-hidden="true" className="ad-pop absolute right-0 top-8 flex items-center gap-2 rounded-2xl bg-white px-3 py-2 text-xs font-bold text-slate-900 shadow-xl ring-1 ring-slate-100">
        <ActiveIcon size={16} style={{ color: tone }} />
        {name}
      </div>
    </div>
  )
}

export default function AppDownload() {
  const [ref, { visible, seen }] = useVisible()

  return (
    <Section id="app">
      <style>{css}</style>
      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-6 overflow-hidden rounded-3xl border border-white bg-[radial-gradient(circle_at_0%_0%,#ddd6fe99,transparent_45%),radial-gradient(circle_at_100%_100%,#fecdd380,transparent_45%)] bg-white px-4 py-8 text-center shadow-[0_50px_100px_-50px_#7c3aed66] ring-1 ring-violet-100 sm:rounded-[2rem] sm:px-10 sm:py-14 md:grid-cols-[3fr_2fr] md:text-left">
        <div ref={ref} className={`${visible ? '' : 'ad-wait'} ${seen ? 'ad-show' : ''} min-w-0`}>
          <p className="ad-rise inline-block rounded-full bg-white px-4 py-2 text-xs font-bold text-violet-700 shadow-sm ring-1 ring-violet-100 sm:text-sm">Learning that goes wherever you go</p>

          <h2 className="my-4 text-balance text-[clamp(1.75rem,8vw,3rem)] font-extrabold leading-tight text-slate-900 md:text-4xl lg:text-5xl">
            {headline.map((word, i) => (
              <span key={i}>
                <span style={delay(i * 0.08)} className={`ad-rise inline-block ${i >= 5 ? 'bg-gradient-to-r from-violet-700 to-rose-600 bg-clip-text text-transparent' : ''}`}>{word}</span>{' '}
              </span>
            ))}
          </h2>

          <p style={delay(0.2)} className="ad-rise mx-auto max-w-xl text-sm leading-relaxed text-slate-600 sm:text-lg md:mx-0">Discover skills, connect with teachers and explore learning opportunities directly from your smartphone. Download Leteski and take the first step towards a more skilled, connected and empowered future.</p>

          <div style={delay(0.3)} className="ad-rise mt-6">
            <a href={PLAY_URL} target="_blank" rel="noreferrer" className="group relative flex min-h-[60px] w-full items-center justify-between gap-2 overflow-hidden rounded-full bg-black py-2 pl-4 pr-2 text-sm font-bold text-white shadow-xl shadow-black/30 transition hover:scale-105 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-black active:scale-95 sm:inline-flex sm:w-auto sm:gap-5 sm:pl-7 sm:text-lg">
              <span aria-hidden="true" className="ad-shine absolute inset-y-0 -left-[30%] w-16 -skew-x-12 bg-white/25" />
              <Smartphone aria-hidden="true" className="relative hidden shrink-0 min-[360px]:block" />
              <span className="relative">Download on Google Play</span>
              <span aria-hidden="true" className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-black transition-transform duration-300 group-hover:-rotate-45">
                <ArrowRight size={20} />
              </span>
            </a>
          </div>

          <ul className="mt-5 flex flex-wrap justify-center gap-2 md:justify-start">
            {motto.map((line, i) => (
              <li key={line} style={delay(0.4 + i * 0.12)} className="ad-rise rounded-full bg-white px-3 py-1.5 text-xs font-bold text-slate-700 shadow-md ring-1 ring-violet-100 sm:text-sm">{line}</li>
            ))}
          </ul>
        </div>

        <Phone />
      </div>
    </Section>
  )
}