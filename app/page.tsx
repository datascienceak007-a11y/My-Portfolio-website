import { Navbar } from '@/components/sections/navbar';
import { Hero } from '@/components/sections/hero';
import { About } from '@/components/sections/about';
import { Skills } from '@/components/sections/skills';
import { Projects } from '@/components/sections/projects';
import { Journey } from '@/components/sections/journey';
import { Achievements } from '@/components/sections/achievements';
import { ProblemSolving } from '@/components/sections/problem-solving';
import { GitHubSection } from '@/components/sections/github-section';
import { Learning } from '@/components/sections/learning';
import { Contact } from '@/components/sections/contact';
import { Footer } from '@/components/sections/footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Achievements />
        <ProblemSolving />
        <GitHubSection />
        <Learning />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
