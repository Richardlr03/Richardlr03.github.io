import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroGraph } from './components/HeroGraph';
import { AboutSection } from './sections/AboutSection';
import { AwardsSection } from './sections/AwardsSection';
import { EducationSection } from './sections/EducationSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { Hero } from './sections/Hero';
import { Highlights } from './sections/Highlights';
import { LeadershipSection } from './sections/LeadershipSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { SkillsSection } from './sections/SkillsSection';
import { SkillProvider } from './skillFocus';
import { usePageEffects } from './usePageEffects';

export function App() {
  usePageEffects();

  return (
    <SkillProvider>
      <div id="top" className="relative isolate">
        <div aria-hidden="true" className="backdrop" />
        <HeroGraph />
        <div aria-hidden="true" className="cursor-glow" />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-60 focus:rounded-control focus:bg-primary focus:px-gutter-md focus:py-2 focus:text-on-primary"
        >
          Skip to content
        </a>
        <Header />
        <main
          id="main"
          tabIndex={-1}
          className="mx-auto flex max-w-5xl flex-col gap-section-sm px-gutter-md py-section-sm outline-none md:gap-section-lg md:px-gutter-xl md:py-section-lg"
        >
          <Hero />
          <Highlights />
          <ExperienceSection />
          <ProjectsSection />
          <LeadershipSection />
          <AwardsSection />
          <EducationSection />
          <SkillsSection />
          <AboutSection />
        </main>
        <Footer />
      </div>
    </SkillProvider>
  );
}
