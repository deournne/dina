'use client'

import { useApp } from '@/components/app-provider'
import { FadeUp, MaskWords } from '@/components/reveal'
import { TransitionLink } from '@/components/transition-link'
import { categories, workIntro } from '@/lib/site'

export function WorkIntro() {
  const { loaded } = useApp()

  return (
    <section className="px-[5vw] pb-20 pt-40 md:px-[3vw] md:pb-32 md:pt-56">
      <p className="mb-6 flex items-center gap-3 text-sm uppercase tracking-[0.2em] text-muted-foreground">
        <span className="size-2 rounded-full bg-accent" />
        Work
      </p>
      <h1 className="text-[clamp(2.75rem,10.5vw,11rem)] font-light leading-[0.95] tracking-[-0.04em] text-balance">
        <MaskWords text={workIntro.heading} when={loaded} delay={0.2} />
      </h1>
      <p className="mt-8 max-w-2xl text-lg font-light leading-snug md:text-2xl">
        {workIntro.text}
      </p>

      <FadeUp delay={0.2} className="mt-16 md:mt-24">
        <nav aria-label="Work categories">
          <ul className="border-t">
            {categories.map((c) => (
              <li key={c.id} className="border-b">
                <TransitionLink
                  href={`/work#${c.id}`}
                  className="group flex items-baseline justify-between gap-6 py-5 md:py-7"
                >
                  <span className="flex items-baseline gap-6 md:gap-12">
                    <span className="w-8 text-sm tabular-nums text-muted-foreground md:w-12">
                      {c.number}
                    </span>
                    <span className="text-2xl font-light tracking-tight transition-transform duration-500 group-hover:translate-x-3 md:text-5xl">
                      {c.label}
                    </span>
                  </span>
                  <span className="size-3 shrink-0 rounded-full bg-accent transition-transform duration-500 group-hover:scale-[2.5]" />
                </TransitionLink>
              </li>
            ))}
          </ul>
        </nav>
      </FadeUp>
    </section>
  )
}
