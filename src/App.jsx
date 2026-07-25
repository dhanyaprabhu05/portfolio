import { useState, useCallback } from "react";
import Ambient from "./components/Ambient.jsx";
import Header from "./components/Header.jsx";
import Hero from "./sections/Hero.jsx";
import About from "./sections/About.jsx";
import Experience from "./sections/Experience.jsx";
import Projects from "./sections/Projects.jsx";
import Skills from "./sections/Skills.jsx";
import Contact from "./sections/Contact.jsx";
import Footer from "./components/Footer.jsx";
import ProjectModal from "./components/ProjectModal.jsx";
import { projects } from "./data/projects.js";
import { useReveal } from "./hooks/useReveal.js";

export default function App() {
  const [openId, setOpenId] = useState(null);
  useReveal();

  const close = useCallback(() => setOpenId(null), []);
  const openProject = projects.find((p) => p.id === openId) || null;

  return (
    <>
      <Ambient />
      <Header />
      <main id="top">
        <Hero />
        <About />
        <Experience />
        <Projects onOpen={setOpenId} />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <ProjectModal project={openProject} onClose={close} />
    </>
  );
}
