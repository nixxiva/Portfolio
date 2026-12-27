import { Navbar } from "../components/Navbar";
import { HeroSection } from "../components/HeroSection";
import { SkillsSection } from "../components/SkillsSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { ContactSection } from "../components/ContactSection";

export const Home = () => (
  <>
    <Navbar />
    <main>
      <HeroSection />
      <ProjectsSection />
      <SkillsSection />
    </main>
    <ContactSection />
  </>
);
