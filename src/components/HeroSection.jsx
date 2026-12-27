import { useRef } from "react";
import { ArrowDownRight } from "lucide-react";

export function HeroSection() {
  const artwork = useRef(null);

  function moveArtwork(event) {
    if (event.pointerType !== "mouse" || !window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    artwork.current.style.setProperty("--dx", x * 12 + "px");
    artwork.current.style.setProperty("--dy", y * 10 + "px");
  }

  return (
    <section className="hero wrap" onPointerMove={moveArtwork}
      onPointerLeave={() => artwork.current.removeAttribute("style")}>
      <div className="identity">
        <p className="eyebrow">Developer profile</p>
        <h1>Sarah Angelica<br />Bustinera<span>.</span></h1>
        <p className="role">Full-Stack Web Developer</p>
        <p className="location">Taguig, Philippines</p>
        <div className="actions">
          <a className="action primary" href="#projects">View projects <ArrowDownRight /></a>
          <a className="action" href="/resume/Sarah_Bustinera_CV.pdf" target="_blank" rel="noreferrer">View CV</a>
        </div>
      </div>
      <div className="artwork" ref={artwork} aria-hidden="true">
        <img src="/materials/archive.webp" alt="" width="480" height="390" fetchPriority="high" />
        <div className="map-layer" />
        <div className="photo-layer" />
      </div>
    </section>
  );
}
