import { useLayoutEffect, useRef, useState } from "react"
import { about } from "../components/about"
import { projects } from "../components/projects"
import Accessories from "./Accessories"
import { ProjectArt } from "./Explorer"
import { Clock, Sprite } from "./RetroUI"
import "./touch-desktop.css"

const shortcuts = ["Projects", "Skills", "Contact", "About Me", "Resume", "Trash"]
const dock = ["About Me", "Projects", "Skills", "Contact", "Resume"]
const icons = {
  Projects: [35, 227, 110, 86], Skills: [29, 54, 121, 112], Contact: [40, 552, 104, 74],
  Resume: [45, 382, 92, 99], Trash: [45, 687, 86, 92]
}
const paths = {
  home: "M1 1h9v9H1zm13 0h9v9h-9zM1 14h9v9H1zm13 0h9v9h-9z",
  village: "M1 10h3V7h3V4h3V1h4v3h3v3h3v3h3v3h-3v9h-6v-7h-4v7H4v-9H1z",
  back: "M10 3h3v3h-3v3H7v2h15v3H7v2h3v3h3v3h-3v-3H7v-3H4v-2H1v-3h3V8h3V6h3z",
  sound: "M1 9h5l7-6v18l-7-6H1zM16 7h2v10h-2zm4-3h2v16h-2z",
  mute: "M1 9h5l7-6v18l-7-6H1zM15 8h2v2h-2zm2 2h2v2h-2zm2 2h2v2h-2zm2 2h2v2h-2zm0-6h2v2h-2zm-4 4h2v2h-2zm-2 2h2v2h-2zm4-4h2v2h-2z"
}

function Icon({ name }) {
  if (icons[name]) return <Sprite rect={icons[name]} className={"touch" + name}/>
  if (name === "About Me") return <svg aria-hidden="true" viewBox="0 0 34 32" shapeRendering="crispEdges">
    <path stroke="#221c29" strokeWidth="2" fill="#fff2cb" d="M2 6H32V30H2Z"/>
    <path fill="#c6684e" stroke="#221c29" strokeWidth="2" d="M13 2H21V9H13Z"/>
    <path fill="#9b7460" d="M8 12h6v6H8zm-2 7h10v6H6zm13-6h9v2h-9zm0 5h9v2h-9zm0 5h7v2h-7z"/>
  </svg>
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" shapeRendering="crispEdges">
    <path d={paths[name]}/>
  </svg>
}

function Buchi() {
  const [happy, setHappy] = useState(false)
  return <button className="touchPet" aria-label="Pet Buchi" aria-pressed={happy} onClick={() => setHappy(!happy)}>
    <Sprite rect={[385, 642, 176, 271]}/>
    <Sprite rect={[306, 729, 121, 44]} className="dogName"/>
    <svg aria-hidden="true" viewBox="0 0 11 10" shapeRendering="crispEdges">
      <path fill="#fe7584" d="M1 0h3v1h1v1h1V1h1V0h3v1h1v4h-1v1H9v1H8v1H7v1H6v1H5V9H4V8H3V7H2V6H1V5H0V1h1Z"/>
      <path fill="#fff4ce" d="M2 1h2v1H2z"/>
    </svg>
  </button>
}

function ProjectFiles({ open }) {
  const labels = { 1: "Mealiably", 3: "Real Estate" }
  return <div className="touchFiles">
    {projects.map((project, i) => <button key={project.id} onClick={() => open(i)}>
      <ProjectArt id={project.id}/>
      <span>{labels[project.id] || project.title}</span>
    </button>)}
  </div>
}

function ProjectDetails({ project }) {
  return <>
    <div className="touchContent" tabIndex={0}>
      <h1>{project.title}</h1>
      <img className="touchShot" src={project.thumbnail} alt={project.title + " preview"}/>
      <p>{project.description}</p>
      <p className="touchTech">{project.tags.join(" · ")}</p>
    </div>
    <div className="touchActions">
      <a className="touchKey" href={project.demoUrl} target="_blank" rel="noreferrer">Live demo</a>
      {project.githubUrl && <a className="touchKey" href={project.githubUrl} target="_blank" rel="noreferrer">Code</a>}
    </div>
  </>
}

function AppBody({ page, tablet, open, contact, resume }) {
  if (typeof page === "number") return <ProjectDetails project={projects[page]}/>
  if (page === "Projects") return <ProjectFiles open={open}/>
  if (page === "About Me") return <>
    <div className="touchContent" tabIndex={0}>
      {!tablet && <Sprite rect={[232, 156, 399, 376]} className="touchPortrait"/>}
      <h1>Sarah Angelica Bustinera</h1>
      {about.map(({title, paragraphs}) => <section key={title}>
        <h2>{title}</h2>{paragraphs.map(text => <p key={text}>{text}</p>)}
      </section>)}
    </div>
    <div className="touchActions">
      <button className="touchKey" onClick={() => open("Contact")}>Contact</button>
      <button className="touchKey" onClick={() => open("Resume")}>Resume</button>
    </div>
  </>
  if (page === "Resume") return <div className="touchContent">
    <h1>Sarah Angelica Bustinera</h1>
    <p>Full-Stack Developer</p>
    <a className="touchKey" href={resume} target="_blank" rel="noreferrer">Open PDF</a>
    <a className="touchKey" href={resume} download="Sarah_Bustinera_CV.pdf">Download CV</a>
  </div>
  return <div className="touchAccessory"><Accessories name={page} contact={contact} resume={resume}/></div>
}

function AppWindow({ page, open, tablet, contact, resume }) {
  const detail = typeof page === "number"
  const back = detail ? "Projects" : "Home"
  const title = detail ? "Projects" : page
  const folder = tablet && page === "Projects"
  const turn = step => open((page + step + projects.length) % projects.length)
  return <section className="touchWindow" aria-label={title}>
    <div className="touchBar">
      {folder ? <Icon name="Projects"/> :
        <button onClick={() => open(back)} aria-label={"Back to " + back}><Icon name="back"/>{back}</button>}
      {detail ? <div className="touchPager">
        <button onClick={() => turn(-1)} aria-label="Previous project"><Icon name="back"/></button>
        <span aria-live="polite">{page + 1} / {projects.length}</span>
        <button onClick={() => turn(1)} aria-label="Next project"><Icon name="back"/></button>
      </div> : title}
    </div>
    <AppBody key={page} {...{page, tablet, open, contact, resume}}/>
  </section>
}

export default function TouchDesktop({ layout, page, open, leave, contact, resume, sound, toggleSound }) {
  const tablet = layout === "tablet"
  const home = page === "Home"
  const current = tablet && home ? "Projects" : page
  const area = useRef(null)
  const previous = useRef(current)
  useLayoutEffect(() => {
    if (previous.current === current) return
    const last = previous.current
    previous.current = current
    // Paging replaces the contents, but leaves the active arrow in place.
    if (typeof last === "number" && typeof current === "number") return
    const root = area.current
    const shortcut = typeof last === "number" ? "Projects" : last
    const target = current === "Home" ? root.querySelector('[aria-label="' + shortcut + '"]') :
      current === "Projects" ? root.querySelectorAll(".touchFiles button")[Number(last) || 0] :
      root.querySelector(".touchBar button")
    target?.focus({ preventScroll: true })
  }, [current])

  function shortcut(name) {
    return <button key={name} className={tablet ? "touchKey" : undefined} aria-label={name} onClick={() => open(name)}>
      <Icon name={name}/>{name}
    </button>
  }

  return <div className={"touchOS " + layout}>
    <header className="touchStatus">
      <Clock/>
      <svg viewBox="0 0 66 16" aria-hidden="true" fill="#fff9db">
        <path d="M0 12h4v4H0zm7-4h4v8H7zm7-4h4v12h-4zm7-4h4v16h-4zm13 1h28v14H34zm29 4h3v6h-3z"/>
        <path fill="#13265b" d="M36 3h24v10H36z"/><path d="M38 5h17v6H38z"/>
      </svg>
    </header>
    <div className="touchScreen" ref={area}>
      {(home || tablet) && <>
        <button className="touchProfile" aria-label="About Me, Nica, Full-Stack Developer" onClick={() => open("About Me")}>
          <span className="touchBar"><Icon name="Skills"/>About Me</span>
          <Sprite rect={[232, 156, 399, 376]} className="touchPortrait"/>
          <Sprite rect={[646, 161, 388, 190]} className="touchGreeting"/>
        </button>
        {!tablet && <div className="touchApps">{shortcuts.map(shortcut)}</div>}
        <Buchi/>
      </>}
      {current !== "Home" && <AppWindow page={current} {...{open, tablet, contact, resume}}/>}
    </div>
    <footer className="touchDock">
      <button className="touchKey" aria-label="Village" onClick={leave}><Icon name="village"/>Village</button>
      {tablet ? dock.map(shortcut) :
        <button className="touchKey" aria-label="Home" onClick={() => open("Home")}><Icon name="home"/></button>}
      <button className="touchKey osSound" aria-label="Click sounds" aria-pressed={sound} onClick={toggleSound}>
        <Icon name={sound ? "sound" : "mute"}/>
      </button>
    </footer>
  </div>
}
