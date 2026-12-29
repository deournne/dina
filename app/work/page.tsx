import type { Metadata } from 'next'
import { Footer } from '@/components/footer'
import { FilmChapter } from '@/components/work/film-chapter'
import { PersonalChapter } from '@/components/work/personal-chapter'
import { ProfessionalChapter } from '@/components/work/professional-chapter'
import { WorkIntro } from '@/components/work/work-intro'

export const metadata: Metadata = {
  title: 'Work — Dina Fitriani',
  description:
    'Professional work, personal practice, and film & acting: three sides of a multidisciplinary creative.',
}

export default function WorkPage() {
  return (
    <>
      <main className="relative z-10 bg-background">
        <WorkIntro />
        <ProfessionalChapter />
        <PersonalChapter />
        <FilmChapter />
      </main>
      <Footer />
    </>
  )
}
