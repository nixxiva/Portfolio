import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { about } from "../components/about"
import Explorer from "./Explorer"
import Accessories from "./Accessories"
import "./desktop.css"

const icons = {
  "My PC":[29,38,140,131], Projects:[35,227,110,86], Resume:[44,373,120,108],
  Contact:[38,527,131,99], Trash:[45,687,86,92], "About Me":[29,38,140,131],
  Skills:[647,290,78,59]
}
const shortcuts = ["My PC","Projects","Resume","Contact","Trash"]
const compactIcons = {
  "About Me":[231,939,49,39], Projects:[490,940,53,38],
  Contact:[40,552,104,74], Resume:[45,382,92,99],
  "My PC":[29,54,121,112]
}
const apps = ["About Me","Projects","Skills","Resume","Contact","Trash","My PC"]
const initial = ["About Me","Projects"].map(name => ({name}))
const mono = new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Manila",hour:"numeric",minute:"2-digit"})

function Sprite({rect:[x,y,w,h], className=""}) {
  return <i aria-hidden="true" className={"osSprite "+className} style={{
    aspectRatio:w+"/"+h, backgroundSize:1586/w*100+"% "+992/h*100+"%",
    backgroundPosition:x/(1586-w)*100+"% "+y/(992-h)*100+"%"
  }}/>
}

function Clock(){
  const [time, setTime] = useState(()=>mono.format(new Date()))
  useEffect(()=>{
    const id = setInterval(()=>setTime(mono.format(new Date())),1000)
    return ()=>clearInterval(id)
  },[])
  return <time title="Philippine time">{time}</time>
}

function Biography({open}) {
  return <div className="osBio">
    <div className="osPortrait">
      <Sprite rect={[232,156,399,376]}/>
      <button onClick={()=>open("Resume")} aria-label="Resume"><Sprite rect={[242,546,192,75]}/></button>
      <button onClick={()=>open("Contact")} aria-label="Contact"><Sprite rect={[454,546,196,75]}/></button>
    </div>
    <div className="osIntro">
      <Sprite rect={[646,161,388,190]}/>
      <div className="osStory" tabIndex={0} aria-label="About Sarah Angelica Bustinera">
        <strong>Sarah Angelica Bustinera</strong>
        <p>{about[0].paragraphs[0]}</p>
        {about.slice(1).map(({title,paragraphs})=><section key={title}>
          <h3>{title}</h3>{paragraphs.map(text=><p key={text}>{text}</p>)}
        </section>)}
        <button className="osKey" onClick={()=>open("Skills")}>View skills</button>
      </div>
    </div>
  </div>
}

function WalkingBuchi(){
  return <svg aria-hidden="true" viewBox="0 0 44 28" shapeRendering="crispEdges" fill="#d47d42" stroke="#331f21">
    <path className="wag" d="M11 14H6v-2H3V9H2V4h3v4h2v2h4z"/>
    <g fill="#a55532">
      <path className="step" d="M12 17h5v9h-5z"/>
      <path className="stride" d="M24 17h4v9h-4z"/>
    </g>
    <path d="M9 21v-3H8v-6h2v-2h15V7h4V4h2V2h7v2h2v4h3v5h-2v2h-7v4h-2v2z"/>
    <path fill="#fff0d7" stroke="none" d="M15 20v-2h11v-3h3v-4h5V8h3V3h1v6h4v4h-2v1h-7v4h-2v2z"/>
    <path d="M33 3h-6v2h-4v2h3v3h6z" fill="#984522"/>
    <path fill="#251626" stroke="none" d="M36 6h2v2h-2zm5 3h3v2h-3z"/>
    <g className="stride"><path d="M9 17h5v7h2v3h-6z"/><path fill="#fff0d7" d="M10 24h6v3h-6z"/></g>
    <g className="step"><path fill="#fff0d7" d="M27 17h4v7h2v3h-6z"/></g>
  </svg>
}

function Dog(){
  const [pose,setPose] = useState("sit")
  const [focused,setFocused] = useState(false)
  useEffect(()=>{
    if(focused) return
    const id = setTimeout(()=>{
      const choices = ["sit","nap","peek","away"].filter(p=>p!==pose)
      if(pose!=="walk" && !matchMedia("(prefers-reduced-motion: reduce)").matches) choices.push("walk")
      setPose(choices[Math.floor(Math.random()*choices.length)])
    },pose==="away"?3500:pose==="walk"?7000:9000+Math.random()*12000)
    return ()=>clearTimeout(id)
  },[pose,focused])
  if(pose==="away") return null
  return <button className={"osDog "+pose} aria-label="Pet Buchi"
    onFocus={e=>setFocused(e.currentTarget.matches(":focus-visible"))} onBlur={()=>setFocused(false)}
    onClick={()=>setPose(pose==="happy"?"sit":"happy")}>
    {pose==="walk"?<WalkingBuchi/>:pose==="nap" ? <i className="asleep"/> : <Sprite rect={[385,642,176,271]}/>}
    <Sprite rect={[306,729,121,44]} className="dogName"/>
    {pose==="happy" && <b>♥</b>}
  </button>
}

function DeskWindow({win,active,dispatch,children,index}) {
  const drag = useRef(null)
  const {name,full,minimized,position} = win
  const send = (type,data)=>dispatch(name,type,data)
  function begin(event){
    if(full || event.target.closest("button") || event.button!==0 || getComputedStyle(event.currentTarget).cursor==="default") return
    const title = event.currentTarget
    const frame = title.parentElement
    const box = frame.getBoundingClientRect()
    const desk = frame.parentElement.getBoundingClientRect()
    drag.current = {x:event.clientX-box.left,y:event.clientY-box.top,w:desk.width-box.width,h:desk.height-box.height}
    title.setPointerCapture(event.pointerId)
  }
  function move(event){
    const d = drag.current
    if(!d || !event.currentTarget.hasPointerCapture(event.pointerId)) return
    const unit = (v,total)=>Math.min(1,Math.max(0,v/(total||1)))
    send("move",{x:unit(event.clientX-d.x,d.w),y:unit(event.clientY-d.y,d.h)})
  }
  const pos = position && !full ? {
    left:position.x*100+"%", top:position.y*100+"%", transform:"translate(" + -position.x*100+"%," + -position.y*100+"%)"
  }:{}
  return <section aria-label={name} role="region" hidden={minimized} tabIndex={-1}
    className={"osFrame"+(active?" front":"")+(full?" full":"")+(position?" moved":"")} data-app={name}
    onPointerDown={()=>{if(!active)send("open")}} onFocus={()=>{if(!active)send("open")}}
    style={{zIndex:index+2,...pos}}>
    <div className="osTitle" onPointerDown={begin} onPointerMove={move}
      onLostPointerCapture={()=>drag.current=null}
      onDoubleClick={e=>{if(!e.target.closest("button"))send("maximize")}}>
      <Sprite rect={name==="About Me"?[228,79,46,39]:name==="Projects"?[700,384,55,41]:compactIcons[name]||icons[name]}/><strong>{name}</strong>
      <button className="osKey" aria-label={"Minimize "+name} onClick={()=>send("minimize")}>_</button>
      <button className="osKey osMax" aria-label={(full?"Restore ":"Maximize ")+name} onClick={()=>send("maximize")}>{full?"❐":<i/>}</button>
      <button className="osKey" aria-label={"Close "+name} onClick={()=>send("close")}>×</button>
    </div>
    <div className="osBody">{children}</div>
  </section>
}

function update(stack,name,type,data) {
  const current = stack.find(w=>w.name===name) || {name}
  if(type==="move") return stack.map(w=>w===current?{...w,position:data}:w)
  if(type==="minimize") return stack.map(w=>w===current?{...w,minimized:true}:w)
  const rest = stack.filter(w=>w.name!==name)
  if(type==="close") return rest
  return [...rest,{...current,minimized:false,full:type==="maximize"?!current.full:current.full}]
}

function useMonitorZoom(root, monitor, visible, setPresent) {
  useLayoutEffect(() => {
    const desktop = root.current
    const stage = monitor.current.closest(".stageFit")
    if (visible) {
      setPresent(true)
      desktop.focus({preventScroll:true})
    }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (!visible) setPresent(false)
      return
    }

    // The village can be cropped or repositioned. Measure the screen in viewport pixels.
    const screen = monitor.current.getBoundingClientRect()
    const room = stage.getBoundingClientRect()
    const x = screen.left + screen.width / 2
    const y = screen.top + screen.height / 2
    const dx = x - desktop.clientWidth / 2
    const dy = y - desktop.clientHeight / 2
    const scale = Math.min(screen.width / desktop.clientWidth, screen.height / desktop.clientHeight) * .86
    const timing = {
      duration: visible ? 500 : 400,
      easing: visible ? "cubic-bezier(.35,0,.16,1)" : "cubic-bezier(.42,0,.2,1)",
      direction: visible ? "normal" : "reverse"
    }
    const origin = `${x - room.left}px ${y - room.top}px`
    const zoom = stage.animate([
      {transformOrigin:origin, scale:1, opacity:1},
      {transformOrigin:origin, scale:1.38, opacity:.44}
    ], timing)
    const expand = desktop.animate([
      {transform:`translate(${dx}px,${dy}px) scale(${scale})`, opacity:0},
      {opacity:1, offset:.25},
      {transform:"translate(0,0) scale(1)", opacity:1}
    ], {...timing, fill:visible ? "none" : "forwards"})
    if (!visible) expand.onfinish = () => setPresent(false)
    return () => {
      zoom.cancel()
      expand.cancel()
    }
  }, [root, monitor, visible, setPresent])
}

export default function Desktop({night,leave,contact,resume,monitor,visible,setPresent}){
  const [stack,setStack]=useState(initial)
  const [menu,setMenu]=useState(false)
  const [sound,setSound]=useState(false)
  const audio=useRef(null)
  const root=useRef(null)
  useMonitorZoom(root, monitor, visible, setPresent)
  const active=stack.findLast(w=>!w.minimized)?.name
  function dispatch(name,type="open",data) {
    setStack(s=>update(s,name,type,data))
    if(type==="close" || type==="minimize") {
      requestAnimationFrame(()=>{
        const desk=root.current
        if(desk) (desk.querySelector('.osTasks [aria-pressed=true]') || desk.querySelector('.osStart')).focus()
      })
    }
  }
  function open(name){
    setMenu(false)
    dispatch(name)
    requestAnimationFrame(()=>root.current?.querySelector(".osFrame.front")?.focus({preventScroll:true}))
  }
  useEffect(()=>{
    return ()=>{audio.current?.close()}
  },[])
  useEffect(()=>{
    if(menu) root.current.querySelector(".osMenu button").focus()
  },[menu])
  function tick(){
    if(!window.AudioContext)return
    const ctx=audio.current??=new AudioContext()
    const oscillator=ctx.createOscillator(),gain=ctx.createGain()
    oscillator.type="square"
    oscillator.frequency.value=680
    gain.gain.value=.025
    gain.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+.055)
    oscillator.connect(gain).connect(ctx.destination)
    oscillator.start()
    oscillator.stop(ctx.currentTime+.06)
  }
  function keys(e){
    if(e.key!=="Escape")return
    if(menu) {
      setMenu(false)
      root.current.querySelector(".osStart").focus()
    }
    else if(active) dispatch(active,"minimize")
    else leave()
  }
  function entries(names,large=false){
    return names.map(name=><button key={name} onClick={()=>open(name)}><Sprite className={"icon"+name.split(" ")[0]} rect={large?icons[name]:compactIcons[name]||icons[name]}/>{name}</button>)
  }
  function content(name) {
    switch(name){
      case "About Me":return <Biography open={open}/>
      case "Projects":return <Explorer onUp={()=>open("My PC")}/>
      case "My PC":return <div className="osFiles">{entries(apps.slice(0,-1))}<button onClick={leave}>← Back to Room</button></div>
      default:return <Accessories {...{name,contact,resume}}/>
    }
  }
  return <main className={"retroOS"+(night?" osNight":"")} tabIndex={-1} ref={root} inert={!visible} aria-label="Nica’s desktop"
    onKeyDown={keys} onClickCapture={e=>{
      if(!e.target.closest(".osStart,.osMenu"))setMenu(false)
      if(sound && e.target.closest("a,button") && !e.target.closest(".osSound"))tick()
    }}>
    <div className="osSpace">
      <div className="osShortcuts">{entries(shortcuts,true)}</div>
      {/* Keep nodes stable during pointer capture. Only the stacking order changes. */}
      {apps.map(name=>{
        const index=stack.findIndex(w=>w.name===name)
        if(index<0) return null
        return <DeskWindow key={name} win={stack[index]} {...{index,dispatch}} active={active===name}>{content(name)}</DeskWindow>
      })}
      <Dog/>
    </div>
    {menu && <div className="osMenu" role="group" aria-label="Start menu">
      {entries(apps)}
      <button onClick={leave}>← Back to Room</button>
    </div>}
    <div className="osBar">
      <button className="osKey osStart" onClick={()=>setMenu(!menu)} aria-expanded={menu}><i/>Start</button>
      <div className="osTasks">
        {apps.filter(name=>stack.some(w=>w.name===name)).map(name=>
          <button key={name} className="osKey" aria-pressed={active===name} aria-label={name}
            onClick={()=>active===name?dispatch(name,"minimize"):open(name)}>
            <Sprite className={"icon"+name.split(" ")[0]} rect={compactIcons[name]||icons[name]}/><span>{name}</span>
          </button>)}
      </div>
      <button className="osSound" aria-label="Click sounds" aria-pressed={sound} onClick={()=>{if(!sound)tick();setSound(!sound)}}>
        <Sprite rect={[1348,941,48,37]}/>
      </button>
      <Clock/>
    </div>
  </main>
}
