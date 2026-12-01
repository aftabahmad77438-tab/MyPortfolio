import Hero from "../sections/Hero.jsx";
import StatsSection from "../sections/StatsSection.jsx";
import ProjectsSection from "../sections/ProjectsSection.jsx";
import AboutSection from "../sections/AboutSection.jsx";
import SkillsSection from "../sections/SkillsSection.jsx";
import CallToAction from "../sections/CallToAction.jsx";

export default function Home() {
  return (
    <>
      <Hero />
      <StatsSection />
      <ProjectsSection compact />
      <AboutSection compact />
      <SkillsSection compact />
      <CallToAction />
    </>
  );
}
