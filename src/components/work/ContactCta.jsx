import { ArrowRight } from 'lucide-react'
import { Reveal } from './Reveal.jsx'

export function ContactCta() {
  return (
    <section aria-labelledby="cta-title" className="px-3 md:px-6">
      <div className="mx-auto max-w-[90rem] overflow-hidden rounded-3xl bg-foreground text-background">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-16 md:grid-cols-12 md:items-end md:px-10 md:py-28">
          <Reveal className="md:col-span-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-background/60">
              Have a project in mind?
            </p>
            <h2
              id="cta-title"
              className="mt-6 text-5xl leading-[0.95] font-semibold tracking-[-0.05em] text-balance md:text-7xl lg:text-8xl"
            >
              {"Let's make your next move a "}
              <span className="font-normal italic text-primary">good one.</span>
            </h2>
          </Reveal>
          <Reveal delay={150} className="md:col-span-4 md:flex md:justify-end">
            <a
              href="/#contact"
              className="group inline-flex items-center gap-4 rounded-full bg-background py-2 pr-2 pl-6 text-base font-medium text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              Start a conversation
              <span className="flex size-11 items-center justify-center rounded-full bg-foreground text-background transition-transform duration-500 group-hover:rotate-[-45deg]">
                <ArrowRight className="size-5" aria-hidden="true" />
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

