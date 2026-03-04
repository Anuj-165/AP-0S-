import { useState, useEffect } from "react";
import Navbar from "./components/navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import WorkingExperience from "./components/Experience";
import AIAssistant from "./components/AIAssistant";
import CursorGlow from "./components/CursorGlow";
import Contact from "./components/Contact";

function App() {
  const [currentSection, setCurrentSection] = useState<string>("hero");

  useEffect(() => {
    const sections: string[] = [
      "hero",
      "about",
      "projects",
      "skills",
      "achievements",
      "contact me"
    ];

    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setCurrentSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      threshold: 0.4,
    });

    sections.forEach((section) => {
      const element = document.getElementById(section);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      sections.forEach((section) => {
        const element = document.getElementById(section);
        if (element) {
          observer.unobserve(element);
        }
      });
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#111827] text-gray-100 overflow-x-hidden">
      <CursorGlow />

      {/* Navbar */}
      <Navbar activeSection={currentSection} />

      {/* Sections */}
      <section id="hero">
        <Hero />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="projects">
        <Projects />
      </section>

      <section id="skills">
        <Skills />
      </section>

      <section id="Experience">
        <WorkingExperience />
      </section>

      <section id="contact me">
        <Contact />
      </section>



      {/* AI Assistant */}
      <AIAssistant currentSection={currentSection} />
    </div>
  );
}

export default App;