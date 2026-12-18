import { useState } from "react";
import { cn } from "@/lib/utils";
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
    ["React", SiReact, "#0891b2"],
    ["Next.js", SiNextdotjs],
    ["TypeScript", SiTypescript, "#3178c6"],
    ["JavaScript", SiJavascript, "#c99b00"],
    ["HTML5", SiHtml5, "#e34f26"],
    ["CSS", SiCss, "#663399"],
    ["Tailwind CSS", SiTailwindcss, "#06b6d4"],
    ["Bootstrap", SiBootstrap, "#7952b3"],
  ],
  Backend: [
    ["Node.js", SiNodedotjs, "#539e43"],
    ["Ruby on Rails", SiRubyonrails, "#cc0000"],
    ["Ruby", SiRuby, "#cc342d"],
    ["Java", FaJava, "#ed8b00"],
    ["Spring Boot", SiSpringboot, "#6db33f"],
    ["Spring Data JPA", SiSpring, "#6db33f"],
    ["Hibernate", SiHibernate, "#998557"],
    ["JWT Authentication", SiJsonwebtokens],
  ],
  Databases: [
    ["PostgreSQL", SiPostgresql, "#336791"],
    ["Supabase", SiSupabase, "#22ad79"],
    ["Neon PostgreSQL", SiNeon, "#00b887"],
    ["TablePlus", FaDatabase, "#d49a00"],
  ],
  "AI & APIs": [
  ["ChatGPT", RiOpenaiFill, "#10a37f"],
  ["Codex", RiTerminalBoxLine, "#5374e7"],
  ["Cursor", SiCursor],
  ["Claude", SiClaude, "#d97757"],
  ["OpenAI API", FaRobot],
  ["RESTful APIs", FaServer],
  ["API Integration", FaPlug],
  ],
  Tools: [
    ["Git", SiGit, "#f05032"],
    ["GitHub", SiGithub],
    ["VS Code", VscVscode, "#007acc"],
    ["IntelliJ IDEA", SiIntellijidea, "#fc519c"],
    ["Postman", SiPostman, "#ff6c37"],
    ["Vite", SiVite, "#8061ed"],
  ],
  Deployment: [
    ["Docker", SiDocker, "#2496ed"],
    ["Vercel", SiVercel],
    ["Render", SiRender],
    ["AWS", FaAws, "#ed8b00"],
  ],
};

const categories = ["All", ...Object.keys(groups)];
const allSkills = Object.values(groups).flat();

export const SkillsSection = () => {
  const [active, setActive] = useState("All");
  const skills = active === "All" ? allSkills : groups[active];

  return (
    <section id="skills" className="bg-secondary/30 px-4 py-24">
      <div className="container mx-auto max-w-5xl">
        <h2 className="mb-8 text-center text-3xl font-bold md:text-4xl">
          My <span className="text-primary">Skills</span>
        </h2>
        <div role="group" aria-label="Filter skills" className="mb-10 flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={active === category}
              onClick={() => setActive(category)}
              className={cn(
                "cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-colors",
                active === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/70 text-foreground hover:bg-primary/15"
              )}
            >
              {category}
            </button>
          ))}
        </div>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {skills.map(([name, Icon, color]) => (
            <li
              key={name}
              className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border/50 bg-card px-2 py-6 text-center shadow-sm transition hover:border-primary/50 hover:shadow-md motion-safe:hover:-translate-y-1"
            >
              <Icon aria-hidden="true" className="text-4xl text-primary" style={{ color }} />
              <span className="text-sm font-medium">{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
