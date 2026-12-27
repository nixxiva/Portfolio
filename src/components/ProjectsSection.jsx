import { useState } from "react";
import { ArrowUpRight, ArrowUp, Github } from "lucide-react";
import { CaseDialog } from "./CaseDialog";
import "./projects.css";

const projects = [
    {
        id: 1,
        title: "Mealiably — AI Meal Planner",
        category: "AI-Powered Application",
        description:
            "An AI-powered meal planning application that delivers personalized meal recommendations through a React frontend and Ruby on Rails REST API, with PostgreSQL for persistent data storage.",
        image: "/projects/mealiably.jpg",
        tags: [
            "React",
            "Ruby on Rails",
            "PostgreSQL",
            "REST API",
            "AI Integration",
            "Cloudflare"
        ],
        demoUrl: "https://mealiably.pages.dev/",
        githubUrl: "https://github.com/nixxiva/AI_Meal_Planning_App"
    },
    {
        id: 2,
        title: "Kanto Finds",
        category: "Full-Stack Marketplace",
        description:
            "A mobile-first marketplace featuring searchable listings, category filtering, multi-photo uploads, detailed product listings, and buyer-seller communication with integrated email notifications.",
        image: "/projects/kanto-finds.png",
        tags: [
            "Next.js",
            "React",
            "TypeScript",
            "Supabase",
            "Tailwind CSS",
            "Brevo"
        ],
        demoUrl: "https://kanto-finds.vercel.app/",
        githubUrl: "https://github.com/nixxiva/kanto-finds"
    },
    {
        id: 3,
        title: "Real Estate Web System",
        category: "Full-Stack Web Application",
        description:
            "A full-stack real estate platform featuring property listings, customer inquiries, and RESTful APIs powered by Java Spring Boot and PostgreSQL, with cloud deployment through Render and Neon.",
        image: "/projects/real-estate.jpg",
        tags: [
            "Java",
            "Spring Boot",
            "PostgreSQL",
            "JavaScript",
            "CSS",
            "REST API",
            "Render",
            "Neon"
        ],
        demoUrl: "https://nixxiva.github.io/real-estate-web-app/",
        githubUrl: "https://github.com/nixxiva/real-estate-web-app"
    },
    {
        id: 4,
        title: "Paw-Tac-Toe",
        category: "Interactive Web Game",
        description:
            "A playful Cat vs. Dog Tic-Tac-Toe game featuring three switchable themes, animated game results, and score tracking. Supports keyboard and mobile touch interactions, with automated unit and end-to-end testing.",
        image: "/projects/paw-tac-toe.png",
        tags: [
            "Next.js",
            "React",
            "TypeScript",
            "CSS",
            "Playwright"
        ],
        demoUrl: "https://paw-tac-toe.vercel.app/",
        githubUrl: "https://github.com/nixxiva/Paw-Tac-Toe"
    }
];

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
