import { useEffect, useRef, useState } from "react"
import { projects } from "../components/projects"

// All source rectangles use the coordinates of the approved 1670 × 941 drawing.
// One coordinate system keeps the artwork, pointer targets and keyboard focus aligned.
const frame = [0, 0, 1670, 941]
const panel = [72, 365, 486, 301]
const signs = [1037, 0, 622, 120]
const percent = (value, total) => (value / total * 100) + "%"

function region([x, y, w, h], [left, top, width, height] = frame) {
  return {
    left: percent(x - left, width), top: percent(y - top, height),
    width: percent(w, width), height: percent(h, height),
    "--size": percent(frame[2], w) + " " + percent(frame[3], h),
    "--origin": percent(x, frame[2] - w) + " " + percent(y, frame[3] - h)
  }
}

const contactSign = region([1247, 0, 200, 120], signs)
const featured = [
  { id: 1, icon: [157, 455, 67, 54], label: [244, 464, 151, 36] },
  { id: 2, icon: [153, 524, 67, 54], label: [244, 529, 190, 36] },
  { id: 3, icon: [149, 584, 75, 58], label: [244, 594, 194, 36] }
]

function FeaturedProjects() {
  const [active, setActive] = useState(null)
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])

  function select(id, delay = 0) {
    clearTimeout(timer.current)
    if (delay) timer.current = setTimeout(() => setActive(id), delay)
    else setActive(id)
  }

  function leaveRow(event) {
    clearTimeout(timer.current)
    const nav = event.currentTarget.parentElement
    const next = event.relatedTarget
    if (next instanceof Element && nav.contains(next) && next.closest("a")) return
    const links = [...nav.querySelectorAll("a")]
    const focused = links.findIndex(link => link.matches(":focus-visible"))
    select(featured[focused]?.id ?? null)
  }

  function navigate(event) {
    if (!["ArrowDown", "ArrowUp"].includes(event.key)) return
    const links = [...event.currentTarget.querySelectorAll("a")]
    const current = links.indexOf(event.target)
    if (current === -1) return
    event.preventDefault()
    const step = event.key === "ArrowDown" ? 1 : -1
    links[(current + step + links.length) % links.length].focus()
  }
  return <nav aria-label="Featured projects" className="print" style={region(panel)} onKeyDown={navigate}
    onBlur={() => select(null)}>
    <strong>Which project do you want to see?</strong>
    {featured.map(({ id, icon, label }, index) => {
      const project = projects.find(p => p.id === id)
      const row = [101, 448 + 65 * index, 427, 65]
      return <a key={id} href={project.demoUrl} target="_blank" rel="noreferrer"
        className={active === id ? "selected" : undefined}
        onPointerEnter={e => { if (e.pointerType === "mouse") select(id, 55) }}
        onPointerLeave={leaveRow}
        onPointerDown={() => select(id)}
        onFocus={() => select(id)}
        style={region(row, panel)} aria-label={project.title}>
        <i aria-hidden="true" className="print itemIcon" style={region(icon, row)}/>
        <span className="print itemName" style={region(label, row)}>{project.title}</span>
      </a>
    })}
    <span aria-hidden="true" className="print glove" style={region([444, 465, 64, 75], panel)}/>
  </nav>
}

function SceneBubble({ className, label, rect, tip, textWidth, onClick, children }) {
  const width = rect[2]
  const inset = (width - textWidth - 38) / 2
  return <button className={className + " bubble"} style={region(rect)} onClick={onClick} aria-label={label}>
    <svg aria-hidden="true" viewBox={`0 0 ${width} 82`} preserveAspectRatio="none"
      style={{transformOrigin:percent(tip,width) + " " + percent(77,82)}}>
      <g shapeRendering="crispEdges">
        <path fill="url(#bubble-paper)" stroke="#241411" strokeWidth="3.5"
          d={`M14 6H${width-14}v4h6v6h4v28h-4v6h-6v4H${tip+23}L${tip} 77V54H14V50H8V44H4V16H8V10H14Z`}/>
        <g transform={`translate(${inset} 16)`}>{children}</g>
      </g>
      <text x={inset+38} y="39" textLength={textWidth} lengthAdjust="spacingAndGlyphs"
        fontFamily="Georgia,serif" fontSize="25" fontWeight="bold"
        fill="#28130f" stroke="#28130f" strokeWidth=".95">{label}</text>
    </svg>
  </button>
}

export function Scene({ night, toggleLight, outfit, open, contact, sleep, pets, pat, buchi, monitor, enterDesktop, children }) {
  return <div className={"stageFit" + (night ? " dusk" : "")}>
    {/* Keep the illustrated letters and strokes transparent over the changing sky. */}
    <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
      <defs>
        <linearGradient id="bubble-paper" x2="0" y2="1">
          <stop stopColor="#fff5d9"/>
          <stop offset="1" stopColor="#f8d59b"/>
        </linearGradient>
        <filter id="room-ink" colorInterpolationFilters="sRGB">
          <feColorMatrix values="1 0 0 0 0   0 1 0 0 0   0 0 1 0 0   -1.55 0 0 1.34 0"/>
        </filter>
      </defs>
    </svg>
    <div className="cozy">
      <div className="scenery" aria-hidden="true">
        <div className="breeze"><i/><i/><i/></div>
        <div className="village"><i/><i/><i/></div>
      </div>
      <button className="light print" style={region([1120, 172, 114, 111])}
        aria-label="Toggle lamp" aria-pressed={night} onClick={toggleLight}/>
      <div className="roomIntro">
        <h1 className="title print" style={region([244, 224, 318, 124])}>
          Hi, I’m Nica! Full-Stack Developer
        </h1>
        <button aria-label="Change outfit" onClick={() => open("Wardrobe")}
          className={"face " + outfit + "Portrait"} style={region([100, 187, 147, 171])}/>
        <FeaturedProjects/>
        <button className="quick print" style={region([129, 673, 376, 82])}
          aria-label="View All Projects" aria-haspopup="dialog" onClick={() => open("Projects")}>
          <svg aria-hidden="true" viewBox="0 0 376 82" preserveAspectRatio="none">
            <text x="63" y="45" textLength="210" lengthAdjust="spacingAndGlyphs"
              fontFamily="Georgia,serif" fontSize="29" fontWeight="bold"
              fill="#2b100b" stroke="#2b100b" strokeWidth=".8">View All Projects</text>
          </svg>
        </button>
      </div>
      <button aria-label="Change outfit" onClick={() => open("Wardrobe")}
        className={"player " + outfit} style={region([1083, 422, 190, 299])}>
        <i aria-hidden="true" className="hands"/>
      </button>
      <button className={"pet " + (sleep ? "asleep" : "awake")} ref={buchi} onClick={pat}
        style={region([1335, 574, 201, 138])} aria-label={sleep ? "Wake Buchi" : "Pet Buchi"}>
        {!sleep && <span key={pets} aria-hidden="true" className={pets ? "happy" : ""}/>}
      </button>
      {children}
      <SceneBubble className="tag" label="Explore Desktop" rect={[965, 375, 232, 82]}
        tip={99} textWidth={160} onClick={enterDesktop}>
        <path fill="#301b1b" d="M2 0H28V2H30V21H28V23H20V25H25V29H5V25H10V23H2V21H0V2H2Z"/>
        <path fill="#edaf66" d="M2 2H28V21H2ZM12 23H18V25H12ZM7 25H23V27H7Z"/>
        <path fill="#30233d" d="M4 4H26V18H4Z"/>
        <path fill="#71cfc0" d="M6 6H24V16H6Z"/>
        <path fill="#fff7da" d="M7 7H15V9H9V12H7Z"/>
      </SceneBubble>
      <button className="monitor" ref={monitor} style={region([1003, 437, 126, 127])} onClick={enterDesktop} aria-label="Open retro desktop">
        <svg aria-hidden="true" viewBox="0 0 13 17" shapeRendering="crispEdges">
          <path fill="#291423" d="M0 0h2v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v2H8v1h1v2h1v2H6v-2H5v-2H4v-1H3v1H2v1H0z"/>
          <path fill="#fff5ce" d="M1 2h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1H6v2h1v2h1v1H7v-1H6v-2H5v-2H3v1H2v1H1z"/>
        </svg>
      </button>
      <SceneBubble className="skills" label="Skills" rect={[1373, 246, 159, 82]}
        tip={35} textWidth={67} onClick={() => open("Skills")}>
        <path fill="#ef9970" stroke="#301b1b" strokeWidth="2.5" strokeLinejoin="round"
          d="M2 23L14 11V6L19 1H25L20 6L24 10L29 5V11L24 16H19L7 28H4L2 26Z"/>
        <path fill="none" stroke="#fff6d6" strokeWidth="2" d="M5 23L16 12V7L19 4"/>
      </SceneBubble>
      <button className="books" style={region([1303, 324, 160, 220])} onClick={() => open("Skills")}>Bookshelf</button>
      <div className="roofSigns" style={region(signs)}>
        <button className="print" style={{...contactSign, left:"0%"}} aria-label="About Me" onClick={() => open("About Me")}>
          <svg viewBox="0 0 200 120" aria-hidden="true">
            <rect x="14" y="40" width="172" height="41" fill="#ffebc6"/>
            <g transform="translate(23 45) scale(2)" shapeRendering="crispEdges">
              <path fill="#38160e" d="M4 0h7v1h2v2h1v5h-2v2h-1v1h2v1h2v4H0v-4h2v-1h2v-1H3V8H1V3h1V1h2z"/>
              <path fill="#a44824" d="M4 2h7v1H8v1H4v2H3V3h1z"/>
              <path fill="#ffb463" d="M4 5h4V3h1v1h2v1h1v3h-2v2H5V8H4zM6 11h3v2H6z"/>
              <path fill="#38160e" d="M5 6h1v2H5zM9 6h1v2H9z"/>
              <path fill="#d67833" d="M2 13h3v1h5v-1h3v2H2z"/>
            </g>
            <text x="59" y="72" textLength="123" lengthAdjust="spacingAndGlyphs" fontFamily="Georgia,serif" fontSize="28" fontWeight="bold" fill="#2b100b" stroke="#2b100b" strokeWidth=".8">About Me</text>
          </svg>
        </button>
        <a className="contact print" style={contactSign} href={contact}>Contact</a>
        <button className="resume print" style={region([1457, 0, 202, 120], signs)} aria-haspopup="dialog" onClick={() => open("Resume")}>Resume</button>
      </div>
      <button className="menuToggle print" style={region([1407, 815, 216, 100])}
        popoverTarget="overview" aria-label="Room menu">Menu</button>
    </div>
  </div>
}
