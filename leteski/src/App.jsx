import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import CoreFeatures from './components/CoreFeatures'
import SkillCategories from './components/SkillCategories'
import HowItWorks from './components/HowItWorks'
import LiveLearning from './components/LiveLearning'
import Instructor from './components/Instructor'
import SkillExchange from './components/SkillExchange'
import WhyChoose from './components/WhyChoose'
import Audience from './components/Audience'
import AppDownload from './components/AppDownload'
import LeadForm from './components/LeadForm'
import FAQ from './components/FAQ'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'
export default function App(){return(<MotionConfig reducedMotion="user"><Navbar/><main>
<Hero/>
<About/>
<CoreFeatures/>
<SkillCategories/>
<HowItWorks/>
<LiveLearning/>
<Instructor/>
<SkillExchange/>
<WhyChoose/>
<Audience/>
<AppDownload/>
<LeadForm/>
<FAQ/>
<FinalCTA/>
</main><Footer/></MotionConfig>)}
