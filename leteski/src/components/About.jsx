import { Section, Button, jump } from './ui'
export default function About(){return <Section id="about" title="Everyone Has Something to Learn. Everyone Has Something to Teach." intro="More than just a learning platform."><div className="grid gap-6 text-lg md:grid-cols-2">
<p>Leteski brings learners, educators, professionals and creators together in one connected digital learning ecosystem.</p>
<p>Whether you're looking to master a new skill, share your expertise or connect with like-minded individuals, Leteski helps you take the next step towards personal and professional growth.</p></div>
<p className="my-8 border-l-4 border-sun pl-4 font-display text-2xl">Learn without boundaries. Share without limitations. Grow together.</p><Button onClick={()=>jump('features')}>Discover Leteski</Button></Section>}
