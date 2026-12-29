import type { Metadata } from 'next'
import { Footer } from '@/components/footer'
import { ProjectList } from '@/components/home/project-list'
import { PageTitle } from '@/components/page-title'

export const metadata: Metadata = {
  title: 'Work — Dina Fitriani',
  description:
    'Selected work across brand campaigns, integrated marketing, brand strategy, art direction, and visual communication.',
}

export default function WorkPage() {
  return (
    <>
      <main className="relative z-10 bg-background pb-[8vw]">
        <PageTitle eyebrow="Selected work" title="Work" />
        <ProjectList heading={false} />
      </main>
      <Footer />
    </>
  )
}
