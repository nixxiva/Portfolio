import { projects } from "../components/projects"
import { groups } from "../components/groups"
import { about } from "../components/about"
import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { Scene } from "./Scene"
import { useDeviceLayout } from "./useDeviceLayout"
import "./art/room.css"
import "./art/room-touch.css"
import "./art/resume.css"

const looks = ["charcoal", "forest", "burgundy"]
const contact = "mailto:sarahbustinera24@gmail.com"
const resume = "/resume/Sarah_Bustinera_CV.pdf"
const Desktop = lazy(() => import("./Desktop"))

const chapters = {
  Profile: about.slice(0, 1),
  Journey: about.slice(1, 2),
  Focus: about.slice(2)
}

function AboutCard({ outfit }) {
  const [page, turn] = useState("Profile")
  return <section className="aboutCard">
    <div className="profileHead">
      <i aria-hidden="true" className={outfit + "Portrait"}/>
      <div><strong>Sarah Angelica Bustinera</strong>Full-Stack Developer</div>
    </div>
    <div className="chapters" role="group" aria-label="About Me sections">
      {Object.keys(chapters).map(name =>
        <button key={name} aria-pressed={page === name} onClick={() => turn(name)}>{name}</button>)}
    </div>
    <div aria-live="polite">
      {chapters[page].map(({title, paragraphs}) => <section key={title}>
        <h3>{title}</h3>
        {paragraphs.map(text => <p key={text}>{text}</p>)}
      </section>)}
    </div>
    {page === "Profile" && <footer>
      <a href={contact}>Get in touch</a>
      <a href={resume} download>Download CV</a>
    </footer>}
  </section>
}

export default function Room() {
  const navigate = useNavigate()
  const { pathname, state } = useLocation()
  const desktop = pathname.replace(/\/$/, "") === "/desktop"
  const monitor = useRef(null)
  const layout = useDeviceLayout()
  // A direct visit to /desktop doesn't need to download the village behind it.
  const [enteredFromRoom, setEnteredFromRoom] = useState(false)
  function enterDesktop() {
    setEnteredFromRoom(true)
    navigate("/desktop", {state:{fromRoom:true}})
  }
  // Restore the open app or project when the visitor returns to the monitor.
  const [touchPage, setTouchPage] = useState("Home")
  // Keep the desktop mounted until the return animation has finished.
  const [present, setPresent] = useState(false)
  const showingDesktop = desktop || present
  const returning = useRef(showingDesktop)
  useEffect(() => {
    if (!showingDesktop && returning.current) monitor.current?.focus({preventScroll:true})
    returning.current = showingDesktop
  }, [showingDesktop])
  const [night, setNight] = useState(false)
  const [outfit, wear] = useState("charcoal")
  const [sleep, setSleep] = useState(false)
  const [pets, pet] = useState(0)
  const [greeting, showGreeting] = useState(false)
  const [greetingFocused, setGreetingFocused] = useState(false)
  const [panel, setPanel] = useState("")
  const buchi = useRef(null)
  const controls = useRef(null)
  const dialog = useRef(null)

  useEffect(() => {
    if (!greeting || greetingFocused) return
    const timeout = setTimeout(() => showGreeting(false), 6000)
    return () => clearTimeout(timeout)
  }, [greeting, pets, greetingFocused])

  function rest() {
    if (greetingFocused) buchi.current?.focus()
    setGreetingFocused(false)
    setSleep(true)
    showGreeting(false)
  }

  function pat() {
    showGreeting(true)
    setSleep(false)
    pet(n => n + 1)
  }

  function change(look) {
    wear(look)
    dialog.current.close()
  }

  function open(name) {
    controls.current?.hidePopover()
    setPanel(name)
  }

  // Render the dialog name and contents before focus enters it.
  useLayoutEffect(() => {
    if (panel) dialog.current.showModal()
  }, [panel])

  const toggleLight = () => setNight(value => !value)
  return <>
  {(!desktop || enteredFromRoom) && <main className="roomShell" data-touch={layout === "desktop" ? undefined : layout} inert={showingDesktop}>
    <Scene {...{night, toggleLight, outfit, open, contact, sleep, pets, pat, buchi, monitor, enterDesktop}}>
      {greeting && <div className="buchiTalk">
        <strong>Buchi</strong>
        <span role="status">Woof! I'm Nica's coding buddy!</span>
        <button aria-label="Let Buchi sleep" onFocus={() => setGreetingFocused(true)} onBlur={() => setGreetingFocused(false)} onClick={rest}>
          <svg aria-hidden="true" width="18" height="16" viewBox="0 0 18 16" fill="currentColor" shapeRendering="crispEdges">
            <path d="M1 7h7v2H6v2H4v2h4v2H0v-2h2v-2h2V9H1zM9 0h9v2h-2v2h-2v2h-2v2h6v2H9V8h1V6h2V4h2V2H9z"/>
          </svg>
          Sleep
        </button>
      </div>}
    </Scene>
    <div id="overview" className="toolbelt" popover="auto" ref={controls}
      onClick={e=>{if(e.target.closest("button,a") && controls.current.matches(":popover-open")) controls.current.hidePopover()}}>
      <button onClick={()=>open("Projects")}>Projects</button>
      <button onClick={()=>open("Skills")}>Skills</button>
      <button onClick={toggleLight}>{night?"Sunset":"Night"}</button>
      <button onClick={()=>open("Wardrobe")}>Outfits</button>
      <button onClick={pat}>Pet Buchi</button>
      <button onClick={sleep?pat:rest}>{sleep?"Wake Buchi":"Let Buchi sleep"}</button>
      <a href={contact}>Contact</a>
      <button aria-haspopup="dialog" onClick={() => open("Resume")}>Resume</button>
    </div>
    <dialog ref={dialog} aria-label={panel} onClose={() => { if (!dialog.current.open) setPanel("") }}
      onClick={e=>{if(e.target===dialog.current) dialog.current.close()}}>
      <header><button className="close" onClick={()=>dialog.current.close()}>Close</button>
        <h2>{panel}</h2></header>
      <article key={panel} tabIndex={panel === "Skills" || panel === "Resume" ? 0 : undefined}>
        {panel === "Resume" && <img className="resumePage" src="/resume/Sarah_Bustinera_CV.jpg"
          alt="Sarah Angelica Bustinera’s résumé. Open PDF for selectable text."/>}
        {panel==="About Me" && <AboutCard outfit={outfit}/>}
        {panel==="Wardrobe" && <div className="looks">{looks.map(look=>
          <button key={look} aria-pressed={look===outfit} onClick={()=>change(look)}>
            <i className={look+"Portrait"}/>{look}
          </button>)}</div>}
        {panel==="Projects" && projects.map((p,index)=><div className="quest" key={p.id}>
          <h3><span aria-hidden="true">0{index+1}</span>{p.title}</h3><p>{p.description}</p>
          <a aria-label={"Live demo for " + p.title} href={p.demoUrl} target="_blank" rel="noreferrer">Live demo</a>
          {p.githubUrl && <a aria-label={"Code for " + p.title} href={p.githubUrl} target="_blank" rel="noreferrer">Code</a>}
        </div>)}
        {panel==="Skills" && Object.entries(groups).map(([name,items])=><div key={name}>
          <h3>{name}</h3><p>{items.map(item=>item.name).join("  /  ")}</p>
        </div>)}
      </article>
      {panel === "Resume" && <footer className="resumeActions">
        <a href={resume} download>Download CV</a>
        <a href={resume} target="_blank" rel="noreferrer">Open PDF</a>
      </footer>}
    </dialog>
  </main>}
  {showingDesktop && <Suspense fallback={<div className="bootScreen" role="status">Starting desktop…</div>}>
    <Desktop {...{night, contact, resume, monitor, setPresent, layout, touchPage, setTouchPage}} visible={desktop}
      leave={() => state?.fromRoom ? navigate(-1) : navigate("/", {replace:true})}/>
  </Suspense>}
  </>
}
