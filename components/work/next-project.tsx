import { FadeUp } from '@/components/reveal'
import { TransitionLink } from '@/components/transition-link'
import type { Project } from '@/lib/site'

export function NextProject({ next }: { next: Project }) {
  return (
    <FadeUp className="mt-24 px-[5vw] md:mt-40 md:px-[3vw]">
      <TransitionLink
        href={`/work/${next.slug}`}
        className="group flex items-end justify-between gap-6 border-t pt-8"
      >
        <span>
          <span className="mb-3 block text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Next project
          </span>
          <span className="block text-[clamp(2.5rem,8vw,8rem)] font-light leading-none tracking-tight text-balance transition-transform duration-500 group-hover:translate-x-3">
            {next.title}
          </span>
        </span>
        <span className="mb-2 size-4 shrink-0 rounded-full bg-accent transition-transform duration-500 group-hover:scale-[3]" />
      </TransitionLink>
    </FadeUp>
  )
}
