const quick=[['Home','#top'],['About Us','#about'],['Explore Skills','#skills'],['How It Works','#how'],['Become an Instructor','#teach'],['Contact Us','#contact']]
// Replace with the real policy page URLs
const legal=['Privacy Policy','Terms & Conditions','Refund & Cancellation Policy','Community Guidelines'].map(x=>[x,'https://www.gizmoverse.org'])
const Col=({h,items})=><div><h3 className="mb-3 text-lg">{h}</h3>{items.map(([t,u])=><a key={t} href={u} className="block py-1 text-white/70 hover:text-sun">{t}</a>)}</div>
export default function Footer(){return <footer className="bg-ink px-5 py-14 text-white"><div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
<div><h3 className="text-xl">Leteski — A Brand by Gizmoverse Private Limited</h3><p className="mt-3 text-white/70">Empowering individuals through learning, teaching, skill exchange and meaningful connections.</p></div><Col h="Quick Links" items={quick}/><Col h="Legal" items={legal}/>
<address id="contact" className="not-italic [overflow-wrap:anywhere]"><Col h="Contact Us" items={[['gizmoverseprivatelimited@gmail.com','mailto:gizmoverseprivatelimited@gmail.com'],['+91 98185 98508','tel:+919818598508'],['www.gizmoverse.org','https://www.gizmoverse.org']]}/><p className="text-white/70">Gizmoverse Private Limited, New Delhi, India</p></address></div>
<p className="mx-auto mt-10 max-w-6xl text-sm text-white/60">© 2026 Gizmoverse Private Limited. All Rights Reserved.</p></footer>}
