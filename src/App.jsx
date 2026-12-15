import { MotionConfig } from "framer-motion";
import About from "./Components/About";
import Contact from "./Components/Contact";
import Experience from "./Components/Experience";
import Footer from "./Components/Footer";
import Hero from "./Components/Hero";
import Navbar from "./Components/Navbar";
import Projects from "./Components/Projects";
import Skills from "./Components/Skills";
import Stats from "./Components/Stats";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="overflow-x-clip">
        <Navbar />
        <main id="main">
          <Hero />
          <Stats />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
