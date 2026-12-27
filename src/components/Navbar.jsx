import { useEffect, useRef, useState } from "react";
import { Folder, Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { AboutSection } from "./AboutSection";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [about, setAbout] = useState(location.hash === "#about");
  const toggle = useRef(null);

  useEffect(() => {
    const syncAbout = () => setAbout(location.hash === "#about");
    window.addEventListener("hashchange", syncAbout);
    return () => window.removeEventListener("hashchange", syncAbout);
  }, []);

  function closeAbout() {
    setAbout(false);
    history.replaceState(history.state, "", location.pathname + location.search);
  }

  return (
    <header id="hero">
      <nav className="wrap" aria-label="Main" onKeyDown={event => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          toggle.current.focus();
        }
      }}>
        <a className="brand" href="#hero" onClick={() => setMenuOpen(false)}>
          <Folder fill="currentColor" strokeWidth={1.2} aria-hidden="true" /> NIXXIVA
        </a>
        <button ref={toggle} className="menu-toggle" aria-label="Menu"
          aria-expanded={menuOpen} aria-controls="navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <div id="navigation" className={menuOpen ? "expanded" : ""}>
          {["About", "Projects", "Skills", "Contact"].map(label => (
            <a key={label} href={"#" + label.toLowerCase()} onClick={() => {
              if (menuOpen) toggle.current.focus();
              setMenuOpen(false);
            }}>{label}</a>
          ))}
        </div>
        <ThemeToggle />
      </nav>
      {about && <AboutSection onClose={closeAbout} />}
    </header>
  );
}
