import '../styles/work.css'
import { projects } from '../lib/projects.js'
import { SiteNav } from '../components/SiteNav.jsx'
import { ContactCta } from '../components/work/ContactCta.jsx'
import { SiteFooter } from '../components/work/SiteFooter.jsx'
import { WorkExplorer } from '../components/work/WorkExplorer.jsx'
import { WorkHero } from '../components/work/WorkHero.jsx'

export default function Work() {
  return (
    <div className="work-page-root min-h-screen overflow-x-clip bg-background font-sans text-foreground antialiased">
      <SiteNav />
      <main className="pt-[68px] md:pt-[78px]">
        <WorkHero count={projects.length} />
        <WorkExplorer />
        <ContactCta />
      </main>
      <SiteFooter />
    </div>
  )
}
