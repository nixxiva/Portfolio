import { useRef, useState } from "react"
import { projects } from "../components/projects"
import "./Explorer.css"

const pageSize = 2
const pageCount = Math.ceil(projects.length / pageSize)
const labels = { 1: "Mealiably", 3: "Real Estate" }
const symbols = {
  left: "M1 7h2V5h2V3h2v2H5v2h10v2H5v2h2v2H5v-2H3V9H1z",
  right: "M15 7h-2V5h-2V3H9v2h2v2H1v2h10v2H9v2h2v-2h2V9h2z",
  up: "M7 1h2v2h2v2h2v2h-2V5H9v10H7V5H5v2H3V5h2V3h2z",
  grid: "M1 1h14v14H1zM3 3v4h4V3zm6 0v4h4V3zM3 9v4h4V9zm6 0v4h4V9z",
  list: "M1 2h14v2H1zm0 5h14v2H1zm0 5h14v2H1z"
}

function Tool({ icon, label, onClick, pressed }) {
  return <button type="button" title={label} aria-label={label} aria-pressed={pressed} onClick={onClick}>
    <svg viewBox="0 0 16 16" aria-hidden="true" shapeRendering="crispEdges">
      <path d={symbols[icon]} fill="currentColor" fillRule="evenodd"/>
    </svg>
  </button>
}

export function ProjectArt({ id }) {
  if (id === 1 || id === 2) return <i aria-hidden="true" className={id === 1 ? "mealArt" : "marketArt"}/>
  return <svg aria-hidden="true" viewBox="0 0 48 36" shapeRendering="crispEdges">
    {id === 3 ? <>
      <path fill="#121325" d="M6 16h36v18H6zM32 3h6v11h-6z"/>
      <path fill="#ffdeaf" d="M8 15h32v17H8zM33 4h4v7h-4z"/>
      <path fill="#121325" d="M1 17h3v-3h4v-3h4V8h4V5h4V2h8v3h4v3h4v3h4v3h4v3h3v4H1z"/>
      <path fill="#d06157" d="M3 18h3v-3h4v-3h4V9h4V6h4V4h4v2h4v3h4v3h4v3h4v3h3v1H3z"/>
      <path fill="#ffada2" d="M7 16h4v-3h4v-3h4V7h4V5h3v3h-6v3h-4v3h-4v3H7z"/>
      <path fill="#432033" d="M10 23h8v7h-8zm20 0h8v7h-8zm-10 0h8v10h-8z"/>
      <path fill="#82c7bf" d="M11 24h2v5h-2zm4 0h2v5h-2zm16 0h2v5h-2zm4 0h2v5h-2z"/>
      <path fill="#da8751" d="M21 24h6v8h-6z"/>
      <path fill="#ffed80" d="M25 28h1v1h-1z"/>
    </> : <>
      <path fill="#101126" d="M8 2h32v2h2v28h-2v2H8v-2H6V4h2z"/>
      <path fill="#62958d" d="M8 4h32v28H8z"/>
      <path fill="#fff1c5" d="M8 4h32v26H8z"/>
      <path fill="#654557" d="M18 4h2v26h-2zm10 0h2v26h-2zM8 12h32v2H8zm0 9h32v2H8z"/>
      <path fill="#c94358" d="M10 5h2v2h2V5h2v2h-2v2h2v2h-2V9h-2v2h-2V9h2V7h-2zm22 19h2v2h2v-2h2v2h-2v2h2v2h-2v-2h-2v2h-2v-2h2v-2h-2z"/>
      {[0, 1, 2].map(n => <path key={n} fill="#24555f" transform={`translate(${10+n*11} ${23-n*9})`} d="M0 1h1v2H0zm2-1h2v2H2zm3 1h1v2H5zM2 3h2v1h1v2H1V4h1z"/>)}
    </>}
  </svg>
}

export default function Explorer({ onUp }) {
  const [page, setPage] = useState(0)
  const [list, setList] = useState(false)
  const [detail, setDetail] = useState(null)
  const view = useRef(null)
  const selected = projects[detail]
  const start = page * pageSize

  function turn(step) {
    if (selected) {
      const next = (detail + step + projects.length) % projects.length
      setDetail(next)
      setPage(Math.floor(next / pageSize))
    } else {
      setPage((page + step + pageCount) % pageCount)
    }
    view.current.scrollTop = 0
  }

  function folder(listMode) {
    setList(listMode)
    setDetail(null)
    view.current.scrollTop = 0
    if (selected) requestAnimationFrame(() => view.current?.querySelectorAll("button")[detail % pageSize]?.focus())
  }

  function inspect(index) {
    setDetail(index)
    view.current.scrollTop = 0
    view.current.focus()
  }

  return <div className="projectExplorer">
    <div className="peBar">
      <Tool icon="left" label={selected ? "Previous project" : "Previous page"} onClick={() => turn(-1)}/>
      <Tool icon="right" label={selected ? "Next project" : "Next page"} onClick={() => turn(1)}/>
      <Tool icon="up" label={selected ? "Back to Projects" : "Up to My PC"} onClick={selected ? () => folder(list) : onUp}/>
      <span aria-live="polite">{selected ? detail + 1 : page + 1} / {selected ? projects.length : pageCount}</span>
      <Tool icon="grid" label="Grid view" pressed={!selected && !list} onClick={() => folder(false)}/>
      <Tool icon="list" label="List view" pressed={!selected && list} onClick={() => folder(true)}/>
    </div>
    <div ref={view} tabIndex={-1} aria-label={selected?.title || "Project files"} className="peBody">
      {selected ? <div className="peDetails">
        <button onClick={() => folder(list)}>← Projects</button>
        <h3>{selected.title}</h3>
        <p>{selected.description}</p>
        <div>{selected.tags.join(" · ")}</div>
        <a href={selected.demoUrl} target="_blank" rel="noreferrer">Live demo</a>
        {selected.githubUrl && <a href={selected.githubUrl} target="_blank" rel="noreferrer">Code</a>}
      </div> : <div className={list ? "peList" : "peGrid"}>
        {projects.slice(start, start + pageSize).map((project, i) =>
          <button key={project.id} onClick={() => inspect(start + i)}>
            <ProjectArt id={project.id}/>
            <span>{labels[project.id] || project.title}</span>
            {list && <small>{project.category}</small>}
          </button>
        )}
      </div>}
    </div>
  </div>
}
