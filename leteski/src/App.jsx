import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import LearnDialog from './components/LearnDialog'

const components = import.meta.glob('./components/*.jsx', { eager: true })
const sections = [
  'About', 'CoreFeatures', 'SkillCategories', 'HowItWorks', 'LiveLearning',
  'Instructor', 'SkillExchange', 'WhyChoose', 'Audience', 'AppDownload',
  'LeadForm', 'FAQ', 'FinalCTA',
]

function section(name) {
  const Component = components[`./components/${name}.jsx`].default
  return (
    <div key={name} data-section={name}>
      <Component />
    </div>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero>{section('SkillDashboard')}</Hero>
        {sections.map(section)}
      </main>
      {section('Footer')}
      <LearnDialog />
    </MotionConfig>
  )
}
