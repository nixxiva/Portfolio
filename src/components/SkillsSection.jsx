import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CaseDialog } from "./CaseDialog";
import "./skills.css";
import {
  SiReact, SiNextdotjs, SiTypescript, SiJavascript, SiHtml5, SiCss,
  SiTailwindcss, SiBootstrap, SiNodedotjs, SiRuby, SiRubyonrails,
  SiSpringboot, SiSpring, SiHibernate, SiJsonwebtokens, SiPostgresql,
  SiSupabase, SiNeon, SiGit, SiGithub, SiIntellijidea, SiPostman,
  SiVite, SiDocker, SiVercel, SiRender,
} from "react-icons/si";
import { FaJava, FaAws, FaRobot, FaServer, FaDatabase, FaPlug } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";
import { SiCursor, SiClaude } from "react-icons/si";
import { RiOpenaiFill, RiTerminalBoxLine } from "react-icons/ri";

const groups = {
  Frontend: [
    { name: "React", Icon: SiReact, color: "#0891b2",
      description: "React builds interactive interfaces from reusable components that update when data changes." },
    { name: "Next.js", Icon: SiNextdotjs,
      description: "Next.js adds file-based routing and server rendering to React applications." },
    { name: "TypeScript", Icon: SiTypescript, color: "#3178c6",
      description: "TypeScript checks types while you write JavaScript, catching mismatches before runtime." },
    { name: "JavaScript", Icon: SiJavascript, color: "#c99b00",
      description: "JavaScript handles browser events, updates page content and communicates with APIs." },
    { name: "HTML5", Icon: SiHtml5, color: "#e34f26",
      description: "Semantic HTML gives pages a structure that browsers and assistive tools can understand." },
    { name: "CSS", Icon: SiCss, color: "#663399",
      description: "CSS controls layout, typography, animation and how a page adapts to different screens." },
    { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#06b6d4",
      description: "Tailwind CSS provides utility classes for creating responsive layouts and consistent styles." },
    { name: "Bootstrap", Icon: SiBootstrap, color: "#7952b3",
      description: "Bootstrap offers a responsive grid and ready-made components such as forms and navigation bars." },
  ],
  Backend: [
    { name: "Node.js", Icon: SiNodedotjs, color: "#539e43",
      description: "Node.js runs JavaScript outside the browser for servers, scripts and development tools." },
    { name: "Ruby on Rails", Icon: SiRubyonrails, color: "#cc0000",
      description: "Ruby on Rails provides conventions for building web applications and APIs with Ruby." },
    { name: "Ruby", Icon: SiRuby, color: "#cc342d",
      description: "Ruby is an object-oriented programming language used for application logic and automation." },
    { name: "Java", Icon: FaJava, color: "#ed8b00",
      description: "Java is a statically typed language used to build backend services and other applications." },
    { name: "Spring Boot", Icon: SiSpringboot, color: "#6db33f",
      description: "Spring Boot helps Java applications serve requests and connect to databases with minimal setup." },
    { name: "Spring Data JPA", Icon: SiSpring, color: "#6db33f",
      description: "Spring Data JPA lets Java applications query and update database records through repository interfaces." },
    { name: "Hibernate", Icon: SiHibernate, color: "#998557",
      description: "Hibernate maps Java objects to relational tables and tracks changes to stored data." },
    { name: "JWT Authentication", Icon: SiJsonwebtokens,
      description: "JSON Web Tokens carry signed claims that a server can verify when authenticating a request." },
  ],
  Databases: [
    { name: "PostgreSQL", Icon: SiPostgresql, color: "#336791",
      description: "PostgreSQL is a relational database with SQL queries, transactions and data constraints." },
    { name: "Supabase", Icon: SiSupabase, color: "#22ad79",
      description: "Supabase combines PostgreSQL with authentication, file storage and APIs." },
    { name: "Neon PostgreSQL", Icon: SiNeon, color: "#00b887",
      description: "Neon hosts PostgreSQL databases in the cloud and supports separate branches for testing changes." },
    { name: "TablePlus", Icon: FaDatabase, color: "#d49a00",
      description: "TablePlus is a desktop client for browsing database tables and running SQL queries." },
  ],
  "AI & APIs": [
    { name: "ChatGPT", Icon: RiOpenaiFill, color: "#10a37f",
      description: "ChatGPT helps explore implementation ideas, explain errors and compare possible solutions." },
    { name: "Codex", Icon: RiTerminalBoxLine, color: "#5374e7",
      description: "Codex is a coding agent that can inspect a repository, edit files and run tests." },
    { name: "Cursor", Icon: SiCursor,
      description: "Cursor is a code editor with AI assistance for navigating and editing a codebase." },
    { name: "Claude", Icon: SiClaude, color: "#d97757",
      description: "Claude can help explain unfamiliar code, review changes and reason through a bug." },
    { name: "OpenAI API", Icon: FaRobot,
      description: "The OpenAI API lets applications submit input to models and use their responses in a product." },
    { name: "RESTful APIs", Icon: FaServer,
      description: "RESTful APIs use HTTP requests to read, create, update and delete resources." },
    { name: "API Integration", Icon: FaPlug,
      description: "API integration connects services by handling requests, responses, authentication and errors." },
  ],
  Tools: [
    { name: "Git", Icon: SiGit, color: "#f05032",
      description: "Git records changes to code and uses branches to keep work in progress separate." },
    { name: "GitHub", Icon: SiGithub,
      description: "GitHub hosts Git repositories and supports code review through pull requests." },
    { name: "VS Code", Icon: VscVscode, color: "#007acc",
      description: "Visual Studio Code is a code editor with integrated debugging, extensions and a terminal." },
    { name: "IntelliJ IDEA", Icon: SiIntellijidea, color: "#fc519c",
      description: "IntelliJ IDEA provides code navigation, refactoring and debugging tools for Java projects." },
    { name: "Postman", Icon: SiPostman, color: "#ff6c37",
      description: "Postman sends API requests and lets developers inspect and test responses." },
    { name: "Vite", Icon: SiVite, color: "#8061ed",
      description: "Vite provides a local development server and bundles web applications for production." },
  ],
  Deployment: [
    { name: "Docker", Icon: SiDocker, color: "#2496ed",
      description: "Docker packages applications and dependencies into containers for repeatable environments." },
    { name: "Vercel", Icon: SiVercel,
      description: "Vercel hosts web projects and can create a preview deployment for each branch." },
    { name: "Render", Icon: SiRender,
      description: "Render hosts web services and background workers with deployments from Git repositories." },
    { name: "AWS", Icon: FaAws, color: "#ed8b00",
      description: "Amazon Web Services provides cloud infrastructure for compute, storage and networking." },
  ],
};

const categories = Object.keys(groups);
const allSkills = Object.values(groups).flat();
const pageSize = 4;

export const SkillsSection = () => {
  const [active, setActive] = useState(categories[0]);
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState(null);
  const skills = active === "All" ? allSkills : groups[active];
  const start = page * pageSize;
  const pageCount = active === "All" ? 1 : Math.ceil(skills.length / pageSize);
  const visible = pageCount === 1 ? skills : skills.slice(start, start + pageSize);

  function changeCategory(category) {
    setActive(category);
    setPage(0);
  }

  return (
    <section id="skills" className="wrap skills" aria-labelledby="skills-heading">
      <div className="skills-heading">
        <h2 id="skills-heading">Skills</h2>
        <span className="skills-rule" />
        <button
          type="button"
          className="skills-all"
          aria-pressed={active === "All"}
          onClick={() => changeCategory("All")}
        >
          All skills
        </button>
        {pageCount > 1 && (
          <div className="skills-pagination">
            <button
              type="button"
              aria-label="Previous skills"
              onClick={() => setPage((page + pageCount - 1) % pageCount)}
            >
              <ChevronLeft aria-hidden="true" size={19} />
            </button>
            <span>{page + 1}/{pageCount}</span>
            <button
              type="button"
              aria-label="Next skills"
              onClick={() => setPage((page + 1) % pageCount)}
            >
              <ChevronRight aria-hidden="true" size={19} />
            </button>
          </div>
        )}
      </div>
      <div role="group" aria-label="Filter skills" className="skills-filters">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={active === category}
            onClick={() => changeCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="skills-frame">
        <ul className="skills-board" aria-live="polite" aria-label={active + " skills"}>
          {visible.map((skill) => (
            <li key={skill.name}>
              <button
                type="button"
                className="skill-note"
                aria-haspopup="dialog"
                onClick={() => setSelected(skill)}
              >
                <skill.Icon aria-hidden="true" style={{ color: skill.color }} />
                {skill.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
      {selected && (
        <CaseDialog title={selected.name} onClose={() => setSelected(null)}>
          <div className="skill-detail">
            <selected.Icon aria-hidden="true" style={{ color: selected.color }} />
            <p>{selected.description}</p>
          </div>
        </CaseDialog>
      )}
    </section>
  );
};
