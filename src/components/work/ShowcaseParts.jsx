import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { cn, pad, splitTitle } from '../../lib/utils.js'

export function ProjectTitle({ title, className, accentClassName }) {
  const [lead, rest] = splitTitle(title)
  return (
    <h2 className={cn('font-semibold tracking-[-0.05em] text-balance', className)}>
      {lead}
      {rest && (
        <>
          <span className="sr-only"> – </span>
          <span
            className={cn(
              'block font-normal italic tracking-[-0.055em] text-primary',
              accentClassName,
            )}
          >
            {rest}
          </span>
        </>
      )}
    </h2>
  )
}

export function ChapterLabel({ number, total, category, tone = 'light', className }) {
  return (
    <p
      className={cn(
        'flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.22em]',
        tone === 'dark' ? 'text-background/55' : 'text-muted-foreground',
        className,
      )}
    >
      <span className={tone === 'dark' ? 'text-background' : 'text-foreground'}>
        {pad(number)}
      </span>
      <span>/ {pad(total)}</span>
      <span aria-hidden="true" className="h-px w-12 bg-current opacity-40" />
      <span className="text-primary">{category}</span>
    </p>
  )
}

export function TagList({ tags, tone = 'light', className }) {
  return (
    <ul
      aria-label="Technologies and services"
      className={cn(
        'flex flex-wrap gap-x-3 gap-y-1.5 font-mono text-[11px] leading-relaxed',
        tone === 'dark' ? 'text-background/60' : 'text-muted-foreground',
        className,
      )}
    >
      {tags.map((tag, i) => (
        <li key={tag} className="flex items-center gap-3">
          {i > 0 && (
            <span aria-hidden="true" className="opacity-40">
              /
            </span>
          )}
          {tag}
        </li>
      ))}
    </ul>
  )
}

export function ViewButton({ onClick, tone = 'light', title }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'group/btn inline-flex shrink-0 items-center gap-4 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary',
        tone === 'dark' ? 'text-background' : 'text-foreground',
      )}
    >
      <span className="relative">
        View project
        <span className="sr-only">: {title}</span>
        <span
          aria-hidden="true"
          className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:origin-left group-hover/btn:scale-x-100"
        />
      </span>
      <span
        aria-hidden="true"
        className={cn(
          'flex size-12 items-center justify-center rounded-full border transition-colors duration-500',
          tone === 'dark'
            ? 'border-background/25 group-hover/btn:border-background group-hover/btn:bg-background group-hover/btn:text-foreground'
            : 'border-foreground/20 group-hover/btn:border-foreground group-hover/btn:bg-foreground group-hover/btn:text-background',
        )}
      >
        <ArrowUpRight className="size-4 transition-transform duration-500 group-hover/btn:rotate-45" />
      </span>
    </button>
  )
}

export function ProjectMedia({ project, alt, className }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={alt}
        loading="lazy"
        className={cn('h-full w-full object-cover object-top', className)}
      />
    )
  }

  return (
    <div
      className={cn(
        'flex h-full w-full flex-col justify-between bg-secondary/70 p-6 text-foreground md:p-8',
        className,
      )}
    >
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
        <span>{project.category}</span>
        <span>{project.number}</span>
      </div>
      <div className="my-auto max-w-md py-4">
        <p className="text-xl font-semibold tracking-[-0.03em] text-balance md:text-2xl">
          {project.title}
        </p>
      </div>
      <div className="flex flex-wrap gap-2 font-mono text-[10px] text-muted-foreground">
        {project.tagList?.slice(0, 3).map((tag) => (
          <span key={tag} className="rounded-full border border-border bg-background/70 px-2.5 py-0.5">
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}

export function Frame({
  project,
  onView,
  aspect = 'aspect-[16/10]',
  position = 'object-top',
  className,
}) {
  const ref = useRef(null)

  function track(event) {
    const node = ref.current
    if (!node || event.pointerType !== 'mouse') return
    const rect = node.getBoundingClientRect()
    node.style.setProperty('--x', `${event.clientX - rect.left}px`)
    node.style.setProperty('--y', `${event.clientY - rect.top}px`)
  }

  return (
    <button
      ref={ref}
      type="button"
      onClick={onView}
      onPointerMove={track}
      aria-label={`Open ${project.title}`}
      className={cn(
        'group/frame relative block w-full cursor-none overflow-hidden rounded-md bg-card text-left [--x:50%] [--y:50%] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary',
        className,
      )}
    >
      <span className={cn('relative block w-full overflow-hidden', aspect)}>
        <ProjectMedia
          project={project}
          alt={`${project.title} preview`}
          className={cn(
            'absolute inset-0 transition-transform duration-[1.6s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/frame:scale-[1.045]',
            position,
          )}
        />
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[var(--y)] left-[var(--x)] flex size-24 -translate-x-1/2 -translate-y-1/2 scale-0 items-center justify-center rounded-full bg-foreground font-mono text-[11px] uppercase tracking-[0.22em] text-background transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/frame:scale-100 group-focus-visible/frame:scale-100"
      >
        View
      </span>
    </button>
  )
}
