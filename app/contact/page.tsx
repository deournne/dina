import type { Metadata } from 'next'
import { ArrowUpRight } from 'lucide-react'
import { Footer } from '@/components/footer'
import { PageTitle } from '@/components/page-title'
import { FadeUp } from '@/components/reveal'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact — Dina Fitriani',
  description: 'Get in touch with Dina Fitriani for marketing, brand, and creative projects.',
}

const links = [
  { label: 'Email', value: site.email, href: `mailto:${site.email}` },
  { label: 'LinkedIn', value: 'Connect on LinkedIn', href: site.linkedin },
  { label: 'CV', value: 'Download CV', href: site.cv },
]

export default function ContactPage() {
  return (
    <>
      <main className="relative z-10 bg-background pb-[8vw]">
        <PageTitle
          eyebrow="Contact"
          title="Let's talk."
          description="Have a brand, a campaign, or an idea that needs a push? Send a note and let's see what we can build together."
        />
        <section className="px-[5vw] py-16 md:px-[3vw] md:py-28">
          <ul className="border-t">
            {links.map((l, i) => (
              <li key={l.label}>
                <FadeUp delay={i * 0.05}>
                  <a
                    href={l.href}
                    target={l.href.startsWith('http') ? '_blank' : undefined}
                    rel={l.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="group flex flex-col justify-between gap-2 border-b py-8 md:flex-row md:items-center md:py-12"
                  >
                    <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                      {l.label}
                    </span>
                    <span className="flex items-center gap-4 text-[clamp(1.75rem,5vw,4.5rem)] font-light leading-none tracking-tight transition-transform duration-500 group-hover:translate-x-3 group-hover:text-accent">
                      {l.value}
                      <ArrowUpRight className="size-[0.7em]" />
                    </span>
                  </a>
                </FadeUp>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer showCta={false} />
    </>
  )
}
