import { useEffect, useState } from "react";
import { config } from "../data/config.js";

const BASE = import.meta.env.BASE_URL;

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("nav-open", open);
    return () => document.body.classList.remove("nav-open");
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <a className="logo" href="#top" aria-label="Home" onClick={close}>
        <span className="logo__mark">DP</span>
        <span className="logo__name">Dhanya Prabhu</span>
      </a>

      <button
        className="nav-toggle"
        type="button"
        aria-label="Open menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span></span>
        <span></span>
      </button>

      <nav className="nav" aria-label="Primary">
        <a href="#about" onClick={close}>About</a>
        <a href="#experience" onClick={close}>Experience</a>
        <a href="#projects" onClick={close}>Projects</a>
        <a href="#skills" onClick={close}>Skills</a>
        <a href="#contact" onClick={close}>Contact</a>
        <a className="nav__resume" href={`${BASE}Resume.pdf`} target="_blank" rel="noopener noreferrer">
          Resume
        </a>
        {config.githubProfile && (
          <a className="nav__github" href={config.githubProfile} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        )}
      </nav>
    </header>
  );
}
