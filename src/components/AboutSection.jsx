import { Fragment } from "react";
import { about } from "./about";
import { CaseDialog } from "./CaseDialog";

export function AboutSection({ onClose }) {
  return (
    <CaseDialog title="About me" onClose={onClose}>
      <div id="about">
        {about.map(({ title, paragraphs }) => (
          <Fragment key={title}>
            <h3>{title}</h3>
            {paragraphs.map(text => <p key={text}>{text}</p>)}
          </Fragment>
        ))}
        <div className="actions">
          <a href="#contact" className="action primary" onClick={onClose}>Get in touch</a>
          <a className="action" href="/resume/Sarah_Bustinera_CV.pdf" download>Download CV</a>
        </div>
      </div>
    </CaseDialog>
  );
}
