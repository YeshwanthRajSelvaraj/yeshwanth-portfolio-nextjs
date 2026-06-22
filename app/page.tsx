import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Research from "@/components/Research";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Certifications from "@/components/Certifications";
import Achievements from "@/components/Achievements";
import EngineeringImpactDashboard from "@/components/EngineeringImpactDashboard";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import AppEffects from "@/components/AppEffects";
import RecruiterMode from "@/components/RecruiterMode";

export default function Home() {
  return (
    <main>
      <AppEffects />
      <Nav />
      <Hero />
      <About />
      <Education />
      <Experience />
      <Research />
      <Projects />
      <Skills />
      <Certifications />
      <Achievements />
      <EngineeringImpactDashboard />
      <Contact />
      <Footer />
      <RecruiterMode />
    </main>
  );
}
