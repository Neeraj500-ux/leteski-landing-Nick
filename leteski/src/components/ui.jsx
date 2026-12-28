import { lazy, Suspense, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const LeadForm = lazy(() => import('./LeadForm'))

export function EnquiryButton({ interest, category, ...props }) {
  const [open, setOpen] = useState(false)
  const trigger = useRef(null)

  const close = () => {
    setOpen(false)
    trigger.current?.focus({ preventScroll: true })
  }

  return (
    <>
      <motion.button {...props} ref={trigger} type="button" aria-haspopup="dialog" onClick={() => setOpen(true)} />
      {open && (
        <Suspense fallback={<span role="status" className="sr-only">Loading enquiry form…</span>}>
          <LeadForm interest={interest} category={category} onClose={close} />
        </Suspense>
      )}
    </>
  )
}

export const Reveal=({children,delay=0,className})=><motion.div className={className} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{delay}}>{children}</motion.div>
export const Section=({id,title,intro,className='',children})=><section id={id} className={`px-5 py-16 md:py-24 ${className}`}><div className="mx-auto max-w-6xl">
{title&&<Reveal className="mb-10 max-w-3xl"><h2 className="text-3xl font-extrabold md:text-5xl">{title}</h2>{intro&&<p className="mt-4 text-lg opacity-80">{intro}</p>}</Reveal>}{children}</div></section>
