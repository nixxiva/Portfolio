import { Navbar } from "../components/Navbar";
import { HeroSection } from "../components/HeroSection";
import { SkillsSection } from "../components/SkillsSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { ContactSection } from "../components/ContactSection";

const Home = () => (
  <>
    <link rel="preload" href="/fonts/fraunces.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
    <Navbar />
    <main>
      <HeroSection />
      <ProjectsSection />
      <SkillsSection />
    </main>
    <ContactSection />
  </>
);

export default Home;
