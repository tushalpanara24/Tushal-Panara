import { cn, pad } from '../../lib/utils.js'
import { Reveal } from './Reveal.jsx'
import {
  ChapterLabel,
  Frame,
  ProjectMedia,
  ProjectTitle,
  TagList,
  ViewButton,
} from './ShowcaseParts.jsx'

const container = 'mx-auto w-full max-w-7xl px-5 md:px-10'

export function CinematicChapter({ item, total, onView }) {
  const { project, number } = item
  return (
    <article className={container}>
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-6">
          <Reveal>
            <ChapterLabel number={number} total={total} category={project.discipline} />
          </Reveal>
          <Reveal delay={80}>
            <ProjectTitle
              title={project.title}
              className="max-w-[16ch] text-[11vw] leading-[0.92] md:text-[6vw] xl:text-[5.75rem]"
            />
          </Reveal>
        </div>
        <Reveal delay={160} className="hidden md:block">
          <ViewButton onClick={onView} title={project.title} />
        </Reveal>
      </div>

      <Reveal variant="clip" className="mt-10 md:mt-14">
        <Frame
          project={project}
          onView={onView}
          aspect="aspect-[16/10] md:aspect-[2/1]"
        />
      </Reveal>

      <Reveal delay={120} className="mt-8 grid grid-cols-1 gap-6 md:mt-10 md:grid-cols-12 md:gap-10">
        <p className="text-lg leading-relaxed text-pretty md:col-span-6 text-muted-foreground">{project.description}</p>
        <TagList tags={project.tagList} className="md:col-span-4 md:col-start-9" />
        <div className="md:hidden">
          <ViewButton onClick={onView} title={project.title} />
        </div>
      </Reveal>
    </article>
  )
}

export function LayeredChapter({ item, total, flip, onView }) {
  const { project, number } = item
  return (
    <article className={container}>
      <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-12 md:gap-8">
        <div className={cn('relative md:col-span-7 md:pb-16', flip ? 'md:order-first' : 'md:order-last')}>
          <Reveal variant="clip">
            <Frame project={project} onView={onView} aspect="aspect-[16/10]" />
          </Reveal>
          <Reveal
            delay={260}
            className={cn('absolute -bottom-6 hidden w-[34%] md:block', flip ? '-right-12' : '-left-20')}
          >
            <figure className="flex flex-col gap-3 bg-background p-2.5 pb-3">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-card">
                <ProjectMedia
                  project={project}
                  alt=""
                  className="absolute inset-0 object-bottom"
                />
              </div>
              <figcaption className="flex justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                <span>Detail</span>
                <span>{pad(number)}</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <div className="relative flex flex-col gap-7 md:col-span-5">
          <span
            aria-hidden="true"
            className="text-outline pointer-events-none absolute -top-[0.55em] -left-[0.04em] select-none text-[9rem] leading-none font-semibold tracking-[-0.06em] md:text-[13rem]"
          >
            {pad(number)}
          </span>
          <Reveal className="relative">
            <ChapterLabel number={number} total={total} category={project.discipline} />
          </Reveal>
          <Reveal delay={80} className="relative">
            <ProjectTitle
              title={project.title}
              className="text-[2.6rem] leading-[0.95] md:text-[3.25rem] xl:text-[4rem]"
            />
          </Reveal>
          <Reveal delay={160} className="relative flex flex-col gap-7">
            <p className="max-w-md text-base leading-relaxed text-pretty text-muted-foreground">
              {project.description}
            </p>
            <TagList tags={project.tagList} />
            <ViewButton onClick={onView} title={project.title} />
          </Reveal>
        </div>
      </div>
    </article>
  )
}

export function StageChapter({ item, total, flip, onView }) {
  const { project, number } = item
  return (
    <article className="group/chapter relative overflow-hidden bg-secondary py-20 md:py-32">
      <span
        aria-hidden="true"
        className="text-outline pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 -translate-y-[18%] select-none text-[46vw] leading-none font-semibold tracking-[-0.07em] md:text-[30vw]"
      >
        {pad(number)}
      </span>

      <div className={cn(container, 'relative')}>
        <Reveal className="flex justify-center">
          <ChapterLabel number={number} total={total} category={project.discipline} />
        </Reveal>

        <Reveal variant="clip" className="mx-auto mt-12 max-w-5xl md:mt-16">
          <div
            className={cn(
              'transition-[rotate] duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/chapter:rotate-0',
              flip ? 'md:rotate-[1.25deg]' : 'md:-rotate-[1.25deg]',
            )}
          >
            <Frame project={project} onView={onView} />
          </div>
        </Reveal>

        <Reveal
          delay={120}
          className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-8 md:mt-16 md:grid-cols-12 md:gap-10"
        >
          <ProjectTitle
            title={project.title}
            className="text-[2.6rem] leading-[0.95] md:col-span-7 md:text-[3.5rem]"
          />
          <div className="flex flex-col gap-6 md:col-span-5 md:pt-2">
            <p className="text-base leading-relaxed text-pretty text-muted-foreground">{project.description}</p>
            <TagList tags={project.tagList} />
            <ViewButton onClick={onView} title={project.title} />
          </div>
        </Reveal>
      </div>
    </article>
  )
}

export function TypographicChapter({ item, total, flip, onView }) {
  const { project, number } = item
  return (
    <article className={container}>
      <Reveal>
        <ChapterLabel number={number} total={total} category={project.discipline} />
      </Reveal>
      <Reveal delay={80} className="mt-6">
        <ProjectTitle
          title={project.title}
          className={cn(
            'text-[12vw] leading-[0.88] md:text-[7.25vw] xl:text-[7rem]',
            flip && 'md:text-right',
          )}
        />
      </Reveal>

      <div className="mt-10 grid grid-cols-1 items-end gap-10 md:mt-14 md:grid-cols-12 md:gap-8">
        <Reveal
          delay={160}
          className={cn('flex flex-col gap-7 md:col-span-4', flip ? 'md:order-last md:col-start-9' : '')}
        >
          <span aria-hidden="true" className="h-px w-16 bg-foreground" />
          <p className="text-base leading-relaxed text-pretty text-muted-foreground">{project.description}</p>
          <TagList tags={project.tagList} />
          <ViewButton onClick={onView} title={project.title} />
        </Reveal>
        <Reveal
          variant="clip"
          className={cn('md:col-span-7', flip ? 'md:order-first md:col-start-1' : 'md:col-start-6')}
        >
          <Frame project={project} onView={onView} />
        </Reveal>
      </div>
    </article>
  )
}

export function InkChapter({ item, total, flip, onView }) {
  const { project, number } = item
  return (
    <article className="bg-foreground py-20 text-background md:py-32">
      <div className={cn(container, 'grid grid-cols-1 items-center gap-12 md:grid-cols-12 md:gap-10')}>
        <div className={cn('relative md:col-span-7', flip && 'md:order-last md:col-start-6')}>
          <Reveal variant="clip">
            <Frame project={project} onView={onView} aspect="aspect-[16/10]" />
          </Reveal>
          <span
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute -bottom-[0.42em] select-none font-mono text-[5rem] leading-none text-primary md:text-[7rem]',
              flip ? '-left-2' : '-right-2',
            )}
          >
            {pad(number)}
          </span>
        </div>

        <div className={cn('flex flex-col gap-7 md:col-span-5', flip && 'md:order-first')}>
          <Reveal>
            <ChapterLabel number={number} total={total} category={project.discipline} tone="dark" />
          </Reveal>
          <Reveal delay={80}>
            <ProjectTitle
              title={project.title}
              className="text-[2.6rem] leading-[0.95] md:text-[3.25rem] xl:text-[4rem]"
            />
          </Reveal>
          <Reveal delay={160} className="flex flex-col gap-7">
            <p className="max-w-md text-base leading-relaxed text-pretty text-background/70">
              {project.description}
            </p>
            <TagList tags={project.tagList} tone="dark" />
            <ViewButton onClick={onView} tone="dark" title={project.title} />
          </Reveal>
        </div>
      </div>
    </article>
  )
}
