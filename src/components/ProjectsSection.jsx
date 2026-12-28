import { useState } from "react";
import { ArrowUpRight, ArrowUp, Github } from "lucide-react";
import { CaseDialog } from "./CaseDialog";
import "./projects.css";

import { projects } from "./projects"

function ProjectFolder({ project, onOpen }) {
  const thumbnail = project.image.replace(/\.[^.]+$/, ".webp");
  return (
    <button className="project-folder" aria-haspopup="dialog" onClick={() => onOpen(project)}>
      <span className="tab-label">File No.<b>{String(project.id).padStart(2, "0")}</b></span>
      <span className="folder-face paper">
        <img src={thumbnail} alt="" loading="lazy" />
        <strong>{project.title}</strong>
        <span className="summary">
          {project.tags.slice(0, 2).join(" · ")}
          <ArrowUpRight aria-hidden="true" />
        </span>
      </span>
    </button>
  );
}

export function ProjectsSection() {
  const [selected, setSelected] = useState(null);
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="projects" className="paper">
      <div className="wrap">
        <div className="section-heading">
          <h2>Project case files</h2>
          <button aria-controls="project-files" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
            {expanded ? <>Show less <ArrowUp /></> : <>View all <ArrowUpRight /></>}
          </button>
        </div>
        <div id="project-files" className={expanded ? "show-all" : ""}>
          {projects.map(project =>
            <ProjectFolder key={project.id} project={project} onOpen={setSelected} />
          )}
        </div>
      </div>
      {selected && (
        <CaseDialog title={selected.title} onClose={() => setSelected(null)}>
          <p className="category">{selected.category}</p>
          <img className="dossier-shot" src={selected.image} alt={selected.title + " application screenshot"} />
          <p>{selected.description}</p>
          <p className="stack">{selected.tags.join(" · ")}</p>
          <div className="actions">
            <a className="action primary" href={selected.demoUrl} target="_blank" rel="noreferrer">Live demo <ArrowUpRight /></a>
            <a className="action" href={selected.githubUrl} target="_blank" rel="noreferrer">GitHub <Github size={18} /></a>
          </div>
        </CaseDialog>
      )}
    </section>
  );
}
