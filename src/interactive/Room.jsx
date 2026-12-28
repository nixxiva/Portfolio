import { projects } from "../components/projects"
import { groups } from "../components/groups"
import { useState, useRef, useEffect } from "react"
import "./art/room.css"

export default function Room(){
  const [sleep,setSleep] = useState(false)
  const [pets,pet] = useState(0)
  const [greeting,showGreeting] = useState(false)
  const [greetingFocused,setGreetingFocused] = useState(false)
  const buchi = useRef(null)
  const controls = useRef(null)
  useEffect(()=>{
    if (!greeting || greetingFocused) return
    const timeout = setTimeout(()=>showGreeting(false), 6000)
    return ()=>clearTimeout(timeout)
  },[greeting,pets,greetingFocused])
  function rest(){
    if (greetingFocused) buchi.current?.focus()
    setGreetingFocused(false)
    setSleep(true)
    showGreeting(false)
  }
  function pat(){
    showGreeting(true)
    setSleep(false)
    pet(n=>n+1)
  }
  const [night,setNight] = useState(false)
  const looks = ["charcoal","forest","burgundy"]
  const [outfit,wear] = useState(()=>{
    try {
      const saved = localStorage.getItem("cozy.outfit")
      if (looks.includes(saved)) return saved
    } catch { /* Private storage may be unavailable. */ }
    return looks[0]
  })
  function change(look){
    wear(look)
    try { localStorage.setItem("cozy.outfit",look) } catch { /* Session only. */ }
    dialog.current.close()
  }
  const dialog = useRef(null)
  const [panel,setPanel] = useState("")
  function open(name){
    controls.current?.hidePopover()
    setPanel(name)
    dialog.current.showModal()
  }
  return <main className="roomShell">
    <div className="stageFit">
      <div className={night?"cozy dusk":"cozy"}>
      <div className="breeze" aria-hidden="true"><i/><i/><i/></div>
      <div className="village" aria-hidden="true"><div><i/><i/><i/></div></div>
      <button className="light" aria-label="Toggle lamp" aria-pressed={night} onClick={()=>setNight(!night)}/>
      <div className="roomIntro">
        <h1 className="title">Hi, I'm Nica! Full-Stack Developer</h1>
        <button aria-label="Change outfit" onClick={()=>open("Wardrobe")} className={"face "+outfit+"Portrait"}/>
        <nav aria-label="Featured projects">
          <strong>Which project do you want to see?</strong>
          {projects.slice(0,3).map((p,index)=>(
            <a key={p.id} href={p.demoUrl} target="_blank" rel="noreferrer" aria-label={p.title}>
              <i className={["meal","market","estate"][index]} aria-hidden="true"/>
              <span>{["Mealiably","Kanto Finds","Real Estate"][index]}</span>
            </a>
          ))}
        </nav>
        <a className="quick" href="/" onClick={e=>{if(location.protocol==="file:"){e.preventDefault();open("Projects")}}}>Quick View</a>
      </div>
      <button aria-label="Change outfit" onClick={()=>open("Wardrobe")} className={"player "+outfit}><i className={"hands "+outfit}/></button>
      <button ref={buchi} className={"pet "+(sleep?"asleep":"awake")} onClick={pat} aria-label={sleep?"Wake Buchi":"Pet Buchi"}>
        {!sleep && <span key={pets} className={pets?"happy":""}>&hearts;</span>}
      </button>
      {greeting && <div className="buchiTalk">
        <span role="status">Woof! I'm Buchi, Nica's coding buddy!</span>
        <button onFocus={()=>setGreetingFocused(true)} onBlur={()=>setGreetingFocused(false)} onClick={rest}>Let Buchi sleep</button>
      </div>}
      <button className="tag" onClick={()=>open("Projects")}>Projects</button>
      <button className="monitor" onClick={()=>open("Projects")}>Computer</button>
      <button className="skills" onClick={()=>open("Skills")}>Skills</button>
      <button className="books" onClick={()=>open("Skills")}>Bookshelf</button>
      <a className="contact" href="mailto:sarahbustinera24@gmail.com">Contact</a>
      <a className="resume" href="/resume/Sarah_Bustinera_CV.pdf" download>Resume</a>
      </div>
    </div>
    <button className="menuToggle" popoverTarget="overview" aria-label="Room menu">
      <svg viewBox="0 0 16 16" width="26" height="26" aria-hidden="true">
        <path fill="currentColor" d="M2 2h12v2H2zM2 7h12v2H2zM2 12h12v2H2z"/>
      </svg>
    </button>
    <div id="overview" className="toolbelt" popover="auto" ref={controls}
      onClick={e=>{if(e.target.closest("button,a") && controls.current.matches(":popover-open")) controls.current.hidePopover()}}>
      <button onClick={()=>open("Projects")}>Projects</button>
      <button onClick={()=>open("Skills")}>Skills</button>
      <button onClick={()=>setNight(!night)}>{night?"Sunset":"Night"}</button>
      <button onClick={()=>open("Wardrobe")}>Outfits</button>
      <button onClick={pat}>Pet Buchi</button>
      <button onClick={sleep?pat:rest}>{sleep?"Wake Buchi":"Let Buchi sleep"}</button>
      <a className="smallOnly" href="mailto:sarahbustinera24@gmail.com">Contact</a>
      <a className="smallOnly" href="/resume/Sarah_Bustinera_CV.pdf" download>Resume</a>
    </div>
    <dialog ref={dialog} aria-label={panel} onClick={e=>{if(e.target===dialog.current) dialog.current.close()}}>
      <header><button className="close" onClick={()=>dialog.current.close()}>Close</button>
        <h2>{panel}</h2></header>
      <article key={panel}>
        {panel==="Wardrobe" && <div className="looks">{looks.map(look=>
          <button key={look} aria-pressed={look===outfit} onClick={()=>change(look)}>
            <i className={look+"Portrait"}/>{look}
          </button>)}</div>}
        {panel==="Projects" && projects.map((p,index)=><div className="quest" key={p.id}>
          <h3><span aria-hidden="true">0{index+1}</span>{p.title}</h3><p>{p.description}</p>
          <a href={p.demoUrl} target="_blank" rel="noreferrer">Live demo</a>
          {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noreferrer">Code</a>}
        </div>)}
        {panel==="Skills" && Object.entries(groups).map(([name,items])=><div key={name}>
          <h3>{name}</h3><p>{items.map(item=>item.name).join("  /  ")}</p>
        </div>)}
      </article>
    </dialog>
  </main>
}
