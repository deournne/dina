'use client'

import { useApp } from '@/components/app-provider'
import { MaskWords } from '@/components/reveal'

export function PageTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description?: string
}) {
  const { loaded } = useApp()

  return (
    <section className="px-[5vw] pb-10 pt-40 md:px-[3vw] md:pb-16 md:pt-56">
      <p className="mb-6 flex items-center gap-3 text-sm uppercase tracking-[0.2em] text-muted-foreground">
        <span className="size-2 rounded-full bg-accent" />
        {eyebrow}
      </p>
      <h1 className="text-[clamp(3.5rem,15vw,16rem)] font-light leading-[0.95] tracking-[-0.04em]">
        <MaskWords text={title} when={loaded} delay={0.2} />
      </h1>
      {description && (
        <p className="mt-8 max-w-2xl text-lg font-light leading-snug md:text-2xl">{description}</p>
      )}
    </section>
  )
}
