import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CaseDialog } from "./CaseDialog";
import "./skills.css";
import { groups } from "./groups"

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
