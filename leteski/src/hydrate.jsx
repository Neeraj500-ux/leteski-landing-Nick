import { hydrateRoot } from 'react-dom/client'
import { MotionConfig } from 'framer-motion'

export function hydrateSection(section, Component) {
  hydrateRoot(section, <MotionConfig reducedMotion="user"><Component /></MotionConfig>)
}
