import { useMemo, useState } from 'react'
import { GalleryVertical, List } from 'lucide-react'
import { projects } from '../../lib/projects.js'
import { cn } from '../../lib/utils.js'
import { ProjectIndex } from './ProjectIndex.jsx'
import { ProjectShowcase } from './ProjectShowcase.jsx'
import { ProjectViewer } from './ProjectViewer.jsx'

export function WorkExplorer() {
  const [view, setView] = useState('gallery')
  const [viewing, setViewing] = useState(null)

  const items = useMemo(
    () => projects.map((project, i) => ({ project, number: i + 1 })),
    [],
  )

  return (
    <section aria-label="Projects" className="pb-24 md:pb-36">
      <div className="sticky top-[68px] z-30 border-y border-border bg-background/85 backdrop-blur-md md:top-[78px]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 md:px-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            {String(items.length).padStart(2, '0')} Projects
          </p>

          <div
            role="group"
            aria-label="Layout"
            className="flex shrink-0 items-center rounded-full border border-border p-0.5"
          >
            <button
              type="button"
              onClick={() => setView('gallery')}
              aria-pressed={view === 'gallery'}
              className={cn(
                'flex size-8 items-center justify-center rounded-full transition-colors',
                view === 'gallery'
                  ? 'bg-secondary text-foreground'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              <GalleryVertical className="size-4" aria-hidden="true" />
              <span className="sr-only">Showcase view</span>
            </button>
            <button
              type="button"
              onClick={() => setView('index')}
              aria-pressed={view === 'index'}
              className={cn(
                'flex size-8 items-center justify-center rounded-full transition-colors',
                view === 'index'
                  ? 'bg-secondary text-foreground'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              <List className="size-4" aria-hidden="true" />
              <span className="sr-only">Index view</span>
            </button>
          </div>
        </div>
      </div>

      {view === 'gallery' ? (
        <div className="pt-20 md:pt-32">
          <ProjectShowcase items={items} total={projects.length} onView={setViewing} />
        </div>
      ) : (
        <div className="mx-auto max-w-7xl px-5 pt-10 md:px-10 md:pt-16">
          <ProjectIndex items={items} />
        </div>
      )}

      <ProjectViewer
        items={items}
        index={viewing}
        total={projects.length}
        onClose={() => setViewing(null)}
        onNavigate={setViewing}
      />
    </section>
  )
}
