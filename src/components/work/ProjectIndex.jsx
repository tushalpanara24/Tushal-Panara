import { useRef, useState } from 'react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { cn } from '../../lib/utils.js'
import { ProjectMedia } from './ShowcaseParts.jsx'

export function ProjectIndex({ items }) {
  const previewRef = useRef(null)
  const [hovered, setHovered] = useState(null)
  const [expanded, setExpanded] = useState(null)

  function handleMove(e) {
    const node = previewRef.current
    if (!node) return
    node.style.transform = `translate3d(${e.clientX + 28}px, ${e.clientY - 120}px, 0)`
  }

  return (
    <div onMouseMove={handleMove} onMouseLeave={() => setHovered(null)} className="relative">
      <div className="hidden grid-cols-12 gap-6 border-b border-foreground pb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground md:grid">
        <span className="col-span-1">No.</span>
        <span className="col-span-6">Project</span>
        <span className="col-span-2">Discipline</span>
        <span className="col-span-3 text-right">Stack</span>
      </div>

      <ul>
        {items.map((item) => {
          const { project, number } = item
          const isOpen = expanded === number
          const panelId = `project-panel-${number}`
          return (
            <li
              key={number}
              className="border-b border-border"
              onMouseEnter={() => setHovered(item)}
            >
              <button
                type="button"
                onClick={() => setExpanded(isOpen ? null : number)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="group grid w-full grid-cols-12 items-baseline gap-x-4 gap-y-2 py-6 text-left md:gap-6 md:py-8"
              >
                <span className="col-span-2 font-mono text-xs text-muted-foreground transition-colors group-hover:text-primary md:col-span-1">
                  {String(number).padStart(2, '0')}
                </span>
                <span className="col-span-9 text-2xl leading-tight font-semibold tracking-[-0.035em] text-balance transition-transform duration-500 group-hover:translate-x-2 md:col-span-6 md:text-4xl">
                  {project.title}
                </span>
                <span className="col-span-1 flex justify-end md:hidden">
                  <ChevronDown
                    aria-hidden="true"
                    className={cn('size-5 text-muted-foreground transition-transform', isOpen && 'rotate-180')}
                  />
                </span>
                <span className="col-span-10 col-start-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground md:col-span-2 md:col-start-auto">
                  {project.discipline}
                </span>
                <span className="hidden font-mono text-[11px] text-muted-foreground md:col-span-3 md:flex md:items-center md:justify-end md:gap-3">
                  <span className="truncate">{project.tagList.slice(0, 2).join(' / ')}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={cn('size-4 shrink-0 transition-transform', isOpen && 'rotate-180')}
                  />
                </span>
              </button>

              <div
                id={panelId}
                hidden={!isOpen}
                className={cn(
                  'grid-cols-12 gap-x-4 gap-y-6 pb-8 md:gap-6',
                  isOpen ? 'grid' : 'hidden',
                )}
              >
                <div className="col-span-12 md:col-span-5 md:col-start-2">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-lg ring-1 ring-border">
                    <ProjectMedia
                      project={project}
                      alt={`${project.title} screenshot`}
                      className="absolute inset-0"
                    />
                  </div>
                </div>
                <div className="col-span-12 flex flex-col gap-4 md:col-span-5 md:col-start-8">
                  <p className="text-[15px] leading-relaxed text-pretty text-muted-foreground">
                    {project.description}
                  </p>
                  <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                    {project.tagList.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-border px-3 py-1 font-mono text-[11px] text-foreground"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex w-fit items-center gap-2 pt-1 text-sm font-medium text-foreground transition-colors hover:text-primary"
                    >
                      Visit live site
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  )}
                </div>
              </div>
            </li>
          )
        })}
      </ul>

      <div
        ref={previewRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 hidden w-80 lg:block"
      >
        <div
          className={cn(
            'relative aspect-[16/10] overflow-hidden rounded-lg bg-card shadow-[0_30px_60px_-20px_rgba(20,20,20,0.4)] ring-1 ring-border transition-all duration-300',
            hovered && expanded !== hovered.number ? 'scale-100 opacity-100' : 'scale-90 opacity-0',
          )}
        >
          {items.map(({ project, number }) => (
            <ProjectMedia
              key={number}
              project={project}
              alt=""
              className={cn(
                'absolute inset-0 transition-opacity duration-300',
                hovered?.number === number ? 'opacity-100' : 'opacity-0',
              )}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

