import { motion } from 'framer-motion'
import { RefreshCw } from 'lucide-react'
import { Section, Button, go } from './ui'
export default function SkillExchange(){return <Section id="exchange" className="text-center"><p className="font-bold text-leaf">Knowledge is better when shared</p><h2 className="mt-3 text-3xl font-extrabold md:text-5xl">Trade Skills. Share Knowledge. Grow Together.</h2>
<motion.div whileInView={{rotate:360}} viewport={{once:true}} transition={{duration:1.4}} className="mx-auto my-8 w-fit rounded-full bg-brand p-6 text-sun"><RefreshCw size={48}/></motion.div>
<div className="mx-auto max-w-2xl space-y-4 text-lg"><p>Imagine teaching someone graphic design while learning photography from them. Or sharing your coding knowledge in exchange for communication skills.</p><p>Leteski makes collaborative learning possible by connecting people who have something valuable to share.</p><p className="font-display text-2xl">You Teach. You Learn. Everyone Grows.</p></div><Button className="mt-8" onClick={()=>go('Exchanging Skills')}>Start Exchanging Skills</Button></Section>}
