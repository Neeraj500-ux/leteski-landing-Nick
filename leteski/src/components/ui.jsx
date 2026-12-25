import { motion } from 'framer-motion'
export const go=(interest,category)=>{window.dispatchEvent(new CustomEvent('lead',{detail:{interest,category}}));document.getElementById('join').scrollIntoView()}
export const jump=id=>document.getElementById(id).scrollIntoView()
const tones={brand:'bg-brand text-white',sun:'bg-sun text-ink',line:'border-2 border-current'}
export const Button=({tone='brand',className='',...p})=><motion.button whileHover={{y:-2}} whileTap={{scale:.97}} className={`rounded-full px-6 py-3 font-bold ${tones[tone]} ${className}`} {...p}/>
export const Reveal=({children,delay=0,className})=><motion.div className={className} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{delay}}>{children}</motion.div>
export const Section=({id,title,intro,className='',children})=><section id={id} className={`px-5 py-16 md:py-24 ${className}`}><div className="mx-auto max-w-6xl">
{title&&<Reveal className="mb-10 max-w-3xl"><h2 className="text-3xl font-extrabold md:text-5xl">{title}</h2>{intro&&<p className="mt-4 text-lg opacity-80">{intro}</p>}</Reveal>}{children}</div></section>
