import type { Metadata } from 'next'
import { Footer } from '@/components/footer'
import { PageTitle } from '@/components/page-title'
import { ParallaxImage } from '@/components/parallax-image'
import { FadeUp, ScrollWords } from '@/components/reveal'
import { capabilities, site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'About — Dina Fitriani',
  description: site.statement,
}

export default function AboutPage() {
  return (
    <>
      <main className="relative z-10 bg-background pb-[8vw]">
        <PageTitle eyebrow="About" title="About" />

        <section className="grid gap-16 px-[5vw] py-16 md:grid-cols-[2fr_3fr] md:gap-24 md:px-[3vw] md:py-28">
          <ParallaxImage
            src="/images/portrait.png"
            alt="Editorial portrait placeholder for Dina Fitriani"
            sizes="(min-width: 768px) 40vw, 100vw"
            amount={8}
            className="aspect-[4/5] w-full"
          />
          <div className="flex flex-col justify-between gap-16">
            <ScrollWords
              text={`${site.statement} I am a multidisciplinary creative professional based in ${site.location}, helping brands connect ideas, people, and business goals.`}
              className="text-[clamp(1.5rem,3vw,3rem)] font-light leading-[1.2] tracking-tight"
            />
            <FadeUp>
              <p className="text-lg font-light leading-relaxed text-muted-foreground">
                Replace this paragraph with your own story: where you started, the teams you have
                worked with, and what drives the way you approach a brief.
              </p>
            </FadeUp>
          </div>
        </section>

        <section className="px-[5vw] py-16 md:px-[3vw] md:py-28">
          <FadeUp>
            <h2 className="mb-8 border-b pb-4 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Capabilities
            </h2>
          </FadeUp>
          <ul>
            {capabilities.map((c, i) => (
              <li key={c}>
                <FadeUp delay={i * 0.03}>
                  <div className="group flex items-center justify-between border-b py-5 transition-colors duration-500 hover:bg-card md:py-7">
                    <span className="text-3xl font-light tracking-tight transition-transform duration-500 group-hover:translate-x-4 md:text-6xl">
                      {c}
                    </span>
                    <span className="size-3 scale-0 rounded-full bg-accent transition-transform duration-500 group-hover:scale-100" />
                  </div>
                </FadeUp>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  )
}
