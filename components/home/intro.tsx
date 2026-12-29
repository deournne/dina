import { ScrollWords } from '@/components/reveal'
import { RoundButton } from '@/components/round-button'
import { site } from '@/lib/site'

export function Intro() {
  return (
    <section className="relative px-[5vw] py-32 md:px-[3vw] md:py-48">
      <div className="mx-auto grid max-w-[110rem] gap-16 md:grid-cols-[1fr_auto] md:gap-24">
        <div>
          <p className="mb-8 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            How I work
          </p>
          <ScrollWords
            text={site.statement}
            className="text-[clamp(1.75rem,4vw,4rem)] font-light leading-[1.15] tracking-tight"
          />
        </div>
        <div className="flex items-end md:pt-40">
          <RoundButton href="/about" label="About me" />
        </div>
      </div>
    </section>
  )
}
