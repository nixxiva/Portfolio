import { projects } from "../components/projects"
import { groups } from "../components/groups"
import { useState, useRef } from "react"
import "./art/room.css"

export default function Room(){
  const [sleep,setSleep] = useState(false)
  const [pets,pet] = useState(0)
  function pat(){
    setSleep(false)
    pet(n=>n+1)
  }
  const [night,setNight] = useState(false)
  const outfit = "charcoal"
  const dialog = useRef(null)
  const [panel,setPanel] = useState("")
  function open(name){
    setPanel(name)
    dialog.current.showModal()
  }
  return <main className="roomShell">
    <div className={night?"cozy dusk":"cozy"}>
      <button className="light" aria-label="Toggle lamp" aria-pressed={night} onClick={()=>setNight(!night)}/>
      <h1 className="title">Hi, I'm Nica! Full-Stack Developer</h1>
      <i className={"face "+outfit+"Portrait"}/>
      <i className={"player "+outfit}><i className={"hands "+outfit}/></i>
      <button className={"pet "+(sleep?"asleep":"awake")} onClick={pat} aria-label={sleep?"Wake Buchi":"Pet Buchi"}>
        {!sleep && <span key={pets} className={pets?"happy":""}>♥</span>}
      </button>
      <nav aria-label="Featured projects">
        {projects.slice(0,2).map(p=><a key={p.id} href={p.demoUrl} target="_blank" rel="noreferrer">{p.title}</a>)}
      </nav>
      <a className="quick" href={location.protocol==="file:"?"#overview":"/"}>Quick View</a>
      <button className="tag" onClick={()=>open("Projects")}>Projects</button>
      <button className="monitor" onClick={()=>open("Projects")}>Computer</button>
      <button className="skills" onClick={()=>open("Skills")}>Skills</button>
      <button className="books" onClick={()=>open("Skills")}>Bookshelf</button>
      <a className="contact" href="mailto:sarahbustinera24@gmail.com">Contact</a>
      <a className="resume" href="/resume/Sarah_Bustinera_CV.pdf" download>Resume</a>
    </div>
  <div id="overview" className="toolbelt">
      <button onClick={()=>open("Projects")}>Projects</button>
      <button onClick={()=>open("Skills")}>Skills</button>
      <button onClick={()=>setNight(!night)}>{night?"Sunset":"Night"}</button>
      <button onClick={pat}>Pet Buchi</button>
      <button onClick={()=>setSleep(!sleep)}>{sleep?"Wake Buchi":"Let Buchi sleep"}</button>
    </div>
    <dialog ref={dialog} aria-label={panel} onClick={e=>{if(e.target===dialog.current) dialog.current.close()}}>
      <article><button className="close" onClick={()=>dialog.current.close()}>Close ×</button>
        <h2>{panel}</h2>
        {panel==="Projects" && projects.map(p=><div key={p.id}>
          <h3>{p.title}</h3><p>{p.description}</p>
          <a href={p.demoUrl} target="_blank" rel="noreferrer">Live demo</a>
          {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noreferrer">Code</a>}
        </div>)}
        {panel==="Skills" && Object.entries(groups).map(([name,items])=><div key={name}>
          <h3>{name}</h3><p>{items.map(item=>item.name).join(" · ")}</p>
        </div>)}
      </article>
    </dialog>
  </main>
}
