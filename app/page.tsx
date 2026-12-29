import { Footer } from '@/components/footer'
import { Hero } from '@/components/home/hero'
import { Intro } from '@/components/home/intro'
import { ProjectList } from '@/components/home/project-list'
import { SlidingText } from '@/components/home/sliding-text'

export default function HomePage() {
  return (
    <>
      <main className="relative z-10 bg-background pb-[8vw]">
        <Hero />
        <Intro />
        <ProjectList />
        <SlidingText />
      </main>
      <Footer />
    </>
  )
}
