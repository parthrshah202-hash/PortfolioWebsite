import Hero from "@/components/sections/Hero/Hero";
import About from "@/components/sections/About/About";
import Skills from "@/components/sections/Skills/Skills";
import Projects from "@/components/sections/Projects/Projects";
import Experience from "@/components/sections/Experience/Experience";
import Education from "@/components/sections/Education/Education";
import Achievements from "@/components/sections/Achievements/Achievements";
import Contact from "@/components/sections/Contact/Contact";
import SectionDivider from "@/components/ui/SectionDivider";

export default function Home() {
  return (
    <div className="w-full">
      <Hero />
      <SectionDivider />
      <About />
      <SectionDivider />
      <Skills />
      <SectionDivider />
      <Projects />
      <SectionDivider />
      <Experience />
      <SectionDivider />
      <Education />
      <SectionDivider />
      <Achievements />
      <SectionDivider />
      <Contact />
    </div>
  );
}
