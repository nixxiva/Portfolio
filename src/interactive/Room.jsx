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
        <a href="https://mealiably.pages.dev/">Mealiably</a>
        <a href="https://kanto-finds.vercel.app/">Kanto Finds</a>
      </nav>
      <a className="quick" href="/">Quick View</a>
      <button className="tag" onClick={()=>open("Projects")}>Projects</button>
      <button className="monitor" onClick={()=>open("Projects")}>Computer</button>
      <button className="skills" onClick={()=>open("Skills")}>Skills</button>
      <button className="books" onClick={()=>open("Skills")}>Bookshelf</button>
      <a className="contact" href="mailto:sarahbustinera24@gmail.com">Contact</a>
      <a className="resume" href="/resume/Sarah_Bustinera_CV.pdf" download>Resume</a>
    </div>
  <div className="toolbelt">
      <button onClick={()=>setNight(!night)}>{night?"Sunset":"Night"}</button>
      <button onClick={pat}>Pet Buchi</button>
      <button onClick={()=>setSleep(!sleep)}>{sleep?"Wake Buchi":"Let Buchi sleep"}</button>
    </div>
    <dialog ref={dialog} aria-label={panel} onClick={e=>{if(e.target===dialog.current) dialog.current.close()}}>
      <article><button className="close" onClick={()=>dialog.current.close()}>Close ×</button>
        <h2>{panel}</h2>
        {panel==="Projects" && <a href="/#projects">View projects</a>}
        {panel==="Skills" && <a href="/#skills">View skills</a>}
      </article>
    </dialog>
  </main>
}
