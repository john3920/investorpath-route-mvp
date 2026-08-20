import Hero from '@/components/sections/Hero'
import WhySection from '@/components/sections/WhySection'
import ProblemSolution from '@/components/sections/ProblemSolution'
import Features from '@/components/sections/Features'
import HowItWorks from '@/components/sections/HowItWorks'
import StartCta from '@/components/sections/StartCta'
import ForWhom from '@/components/sections/ForWhom'
import Roadmap from '@/components/sections/Roadmap'
import FAQ from '@/components/sections/FAQ'
import Waitlist from '@/components/sections/Waitlist'
import Reveal from '@/components/shared/Reveal'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Reveal><WhySection /></Reveal>
      <Reveal><ProblemSolution /></Reveal>
      <Reveal><Features /></Reveal>
      <Reveal><HowItWorks /></Reveal>
      <Reveal><StartCta /></Reveal>
      <Reveal><ForWhom /></Reveal>
      <Reveal><Roadmap /></Reveal>
      <Reveal><FAQ /></Reveal>
      <Reveal><Waitlist /></Reveal>
    </>
  )
}
