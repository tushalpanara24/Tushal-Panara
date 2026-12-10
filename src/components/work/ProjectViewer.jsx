import { useEffect, useRef } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { ChapterLabel, ProjectMedia, ProjectTitle, TagList } from './ShowcaseParts.jsx'

export function ProjectViewer({ items, index, total, onClose, onNavigate }) {
  const ref = useRef(null)
  const item = index === null ? null : items[index]

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (item && !dialog.open) dialog.showModal()
    if (!item && dialog.open) dialog.close()
  }, [item])

  const step = (delta) => {
    if (index === null || items.length < 2) return
    onNavigate((index + delta + items.length) % items.length)
  }

  function handleKey(event) {
    if (event.key === 'ArrowRight') step(1)
    if (event.key === 'ArrowLeft') step(-1)
  }

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onKeyDown={handleKey}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      aria-label={item ? item.project.title : 'Project'}
      className="m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-background p-0 text-foreground backdrop:bg-foreground/50"
    >
      {item && (
        <div key={item.number} className="flex min-h-full flex-col">
          <div className="sticky top-0 z-10 border-b border-border bg-background/90 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 md:px-10">
              <ChapterLabel
                number={item.number}
                total={total}
                category={item.project.discipline}
              />
              <button
                type="button"
                onClick={onClose}
                className="flex size-10 items-center justify-center rounded-full border border-foreground/15 transition-colors hover:bg-foreground hover:text-background"
              >
                <X className="size-4" aria-hidden="true" />
                <span className="sr-only">Close project</span>
              </button>
            </div>
          </div>

          <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 gap-10 px-5 py-10 md:grid-cols-12 md:gap-12 md:px-10 md:py-16">
            <div className="animate-rise md:col-span-8">
              <div className="relative aspect-[16/10] overflow-hidden rounded-md bg-card">
                <ProjectMedia
                  project={item.project}
                  alt={`${item.project.title} full preview`}
                  className="absolute inset-0"
                />
              </div>
            </div>

            <div className="flex animate-rise flex-col gap-8 [animation-delay:120ms] md:sticky md:top-28 md:col-span-4 md:self-start">
              <ProjectTitle
                title={item.project.title}
                className="text-4xl leading-[0.95] md:text-5xl"
              />
              <p className="text-base leading-relaxed text-pretty text-muted-foreground">
                {item.project.description}
              </p>
              <dl className="flex flex-col gap-5 border-t border-border pt-6">
                <div className="flex flex-col gap-1.5">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                    Category
                  </dt>
                  <dd className="text-sm">{item.project.category}</dd>
                </div>
                <div className="flex flex-col gap-1.5">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                    Stack
                  </dt>
                  <dd>
                    <TagList tags={item.project.tagList} className="text-xs text-foreground" />
                  </dd>
                </div>
              </dl>

              {item.project.liveUrl && (
                <a
                  href={item.project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex w-fit items-center gap-3 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  Visit live site
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              )}

              {items.length > 1 && (
                <div className="flex items-center gap-2 border-t border-border pt-6">
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    className="flex size-11 items-center justify-center rounded-full border border-foreground/15 transition-colors hover:bg-foreground hover:text-background"
                  >
                    <ArrowLeft className="size-4" aria-hidden="true" />
                    <span className="sr-only">Previous project</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    className="flex size-11 items-center justify-center rounded-full border border-foreground/15 transition-colors hover:bg-foreground hover:text-background"
                  >
                    <ArrowRight className="size-4" aria-hidden="true" />
                    <span className="sr-only">Next project</span>
                  </button>
                  <span className="ml-2 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                    {`${index + 1} of ${items.length}`}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}

