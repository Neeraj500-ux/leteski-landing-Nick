import { ArrowRight } from 'lucide-react'
import { EnquiryButton, mainCtaLabel, Section } from './ui'

export default function LeadForm() {
  return (
    <Section id="join" title="Ready to Unlock Your Potential?" intro="Take the first step towards learning, teaching or exchanging skills with Leteski.">
      <EnquiryButton
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        className="group flex min-h-[60px] w-full items-center justify-between gap-3 sm:gap-6 rounded-full bg-black py-2 pl-6 pr-2 text-base font-bold text-white shadow-xl shadow-black/20 transition-colors hover:bg-violet-800 sm:w-auto sm:pl-8 sm:text-lg"
      >
        {mainCtaLabel}
        <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-black transition-transform group-hover:-rotate-45">
          <ArrowRight aria-hidden="true" size={22} />
        </span>
      </EnquiryButton>
    </Section>
  )
}
