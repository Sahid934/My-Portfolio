import { MotionConfig } from "framer-motion";
import About from "@/components/About";
import Certificates from "@/components/Certificates";
import Contact from "@/components/Contact";
import CursorGlow from "@/components/CursorGlow";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Journey from "@/components/Journey";
import Marquee from "@/components/Marquee";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import ScrollProgress from "@/components/ScrollProgress";
import Skills from "@/components/Skills";
import { ThemeProvider } from "@/components/ThemeProvider";

const Index = () => (
  <ThemeProvider>
    {/* "user" = skip big motion if the visitor has reduced-motion turned on */}
    <MotionConfig reducedMotion="user">
      <div className="grain relative min-h-screen overflow-x-hidden bg-background text-foreground">
        <ScrollProgress />
        <CursorGlow />
        <Navbar />
        <main className="relative z-10">
          <Hero />
          <Marquee />
          <About />
          <Skills />
          <Projects />
          <Journey />
          <Certificates />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  </ThemeProvider>
);

export default Index;
