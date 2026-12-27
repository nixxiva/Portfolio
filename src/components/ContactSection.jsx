import { ArrowUpRight, Facebook, Instagram } from "lucide-react";

export function ContactSection() {
  return (
    <footer className="wrap" id="contact">
      <div className="section-heading">
        <h2>Get in touch</h2>
        <div className="actions">
          <a className="action primary" href="mailto:sarahbustinera24@gmail.com">Email me <ArrowUpRight /></a>
          <a className="action" href="https://github.com/nixxiva">GitHub</a>
          <a className="action" href="https://www.linkedin.com/in/srhbstnr/">LinkedIn</a>
        </div>
      </div>
      <p className="availability">Open to freelance collaborations and full-time opportunities.</p>
      <div className="contact-links">
        <a href="mailto:sarahbustinera24@gmail.com">sarahbustinera24@gmail.com</a>
        <a href="tel:+639235393276">+63 923 539 3276</a>
        <a href="tel:+639628480254">+63 962 848 0254</a>
        <a aria-label="Facebook" href="https://www.facebook.com/asarah249"><Facebook size={19} /></a>
        <a aria-label="Instagram" href="https://www.instagram.com/srhbstnr/"><Instagram size={19} /></a>
      </div>
    </footer>
  );
}
