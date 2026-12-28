import { useEffect, useState } from "react"
import { groups } from "../components/groups"
import "./Accessories.css"

function Inventory() {
  const [category, setCategory] = useState(Object.keys(groups)[0])
  const [index, select] = useState(0)
  const items = groups[category]
  const current = items[index]
  return <div className="deskAccessory skillBag">
    <div className="deskActions" role="group" aria-label="Skill categories">
      {Object.keys(groups).map(name =>
        <button key={name} aria-pressed={name === category}
          onClick={() => { setCategory(name); select(0) }}>{name}</button>)}
    </div>
    <div className="skillSlots">
      {items.map((item, i) =>
        <button key={item.name} aria-pressed={i === index} onClick={() => select(i)}>
          <item.Icon aria-hidden="true" color={item.color} />
          {item.name}
        </button>)}
    </div>
    <div className="skillInfo" aria-live="polite">
      <strong>{current.name}</strong>
      <p>{current.description}</p>
    </div>
  </div>
}

function Resume({ resume }) {
  const [pdf, setPdf] = useState("")
  useEffect(() => {
    if (!resume.startsWith("data:")) return
    const bytes = Uint8Array.from(atob(resume.split(",")[1]), c => c.charCodeAt(0))
    const url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }))
    setPdf(url)
    return () => URL.revokeObjectURL(url)
  }, [resume])
  const url = resume.startsWith("data:") ? pdf : resume
  return <div className="deskAccessory cvViewer">
    <div className="deskActions">
      <a download="Sarah_Bustinera_CV.pdf" href={resume}>Download CV</a>
      {url && <a href={url} target="_blank" rel="noreferrer">Open PDF</a>}
    </div>
    {url && <iframe title="Sarah Angelica Bustinera’s resume" src={url + "#view=FitH"} />}
  </div>
}

function Compose({ contact }) {
  const [subject, setSubject] = useState("")
  const [body, setBody] = useState("")
  const draft = contact + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body)
  return <div className="deskAccessory mailDraft">
    <div>To <a href={contact}>{contact.replace(/^mailto:/, "")}</a></div>
    <label>Subject
      <input value={subject} onChange={e => setSubject(e.target.value)} maxLength={120}/>
    </label>
    <label>Message
      <textarea rows={5} value={body} onChange={e => setBody(e.target.value)}/>
    </label>
    <div className="deskActions">
      <a href={draft}>Open in email app</a>
      <a href="https://github.com/nixxiva" target="_blank" rel="noreferrer">GitHub</a>
      <a href="https://www.linkedin.com/in/srhbstnr/" target="_blank" rel="noreferrer">LinkedIn</a>
    </div>
  </div>
}

function Trash() {
  const [empty, setEmpty] = useState(false)
  return <div className="deskAccessory wastebasket">
    <div role="status">
      <strong>{empty ? "0 items" : "final_final_v7_REAL.zip"}</strong>
      <p>{empty ? "Buchi buried it. Good thing we have Git." : "Last modified five minutes after the final version."}</p>
    </div>
    <div className="deskActions">
      <button onClick={() => setEmpty(!empty)}>{empty ? "Undo" : "Empty Trash"}</button>
    </div>
  </div>
}

export default function Accessories({ name, contact, resume }) {
  switch (name) {
    case "Skills": return <Inventory />
    case "Resume": return <Resume resume={resume} />
    case "Contact": return <Compose contact={contact} />
    case "Trash": return <Trash />
    default: return null
  }
}
