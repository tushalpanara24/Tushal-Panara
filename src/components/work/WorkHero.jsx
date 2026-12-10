export function WorkHero({ count }) {
    return (
      <section
        aria-labelledby="work-title"
        className="mx-auto max-w-7xl px-5 pt-14 pb-12 md:px-10 md:pt-24 md:pb-20"
      >
        <div className="flex animate-rise items-center gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          <span>Selected work</span>
          <span aria-hidden="true" className="h-px w-10 bg-foreground/30" />
          <span>2026</span>
        </div>
  
        <h1
          id="work-title"
          className="mt-8 text-[13vw] leading-[0.88] font-semibold tracking-[-0.055em] text-balance md:text-[8.5vw] xl:text-[8.25rem]"
        >
          <span className="block animate-rise [animation-delay:80ms]">Thoughtful</span>
          <span className="block animate-rise [animation-delay:160ms]">
            commerce,{' '}
            <span className="font-normal italic tracking-[-0.06em] text-primary">built</span>
          </span>
          <span className="block animate-rise text-primary [animation-delay:240ms]">
            to work<span className="text-foreground">.</span>
          </span>
        </h1>
  
        <div className="mt-12 grid animate-rise grid-cols-1 gap-8 border-t border-foreground/80 pt-6 [animation-delay:360ms] md:mt-16 md:grid-cols-12">
          <p className="max-w-md text-base leading-relaxed text-pretty text-muted-foreground md:col-span-6 md:text-lg">
            Shopify storefronts, conversion improvements, and measurement systems—made to solve real
            eCommerce problems.
          </p>
          <dl className="flex flex-wrap gap-6 sm:gap-10 md:col-span-6 md:justify-end">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                Projects
              </dt>
              <dd className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{count}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                Focus
              </dt>
              <dd className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                Shopify <span className="text-muted-foreground">/</span> CRO{' '}
                <span className="text-muted-foreground">/</span> Analytics
              </dd>
            </div>
          </dl>
        </div>
      </section>
    )
  }
  
  