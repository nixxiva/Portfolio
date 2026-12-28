import "./art/room.css"

export default function Room(){
  const outfit = "charcoal"
  return <main className="roomShell">
    <div className="cozy">
      <h1 className="title">Hi, I'm Nica! Full-Stack Developer</h1>
      <i className={"face "+outfit+"Portrait"}/>
      <i className={"player "+outfit}/>
      <i className="pet awake"/>
      <nav aria-label="Featured projects">
        <a href="https://mealiably.pages.dev/">Mealiably</a>
        <a href="https://kanto-finds.vercel.app/">Kanto Finds</a>
      </nav>
      <a className="quick" href="/">Quick View</a>
      <a className="tag" href="/#projects">Projects</a>
      <a className="skills" href="/#skills">Skills</a>
      <a className="contact" href="mailto:sarahbustinera24@gmail.com">Contact</a>
      <a className="resume" href="/resume/Sarah_Bustinera_CV.pdf" download>Resume</a>
    </div>
  </main>
}
