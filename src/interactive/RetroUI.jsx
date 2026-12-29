import { useEffect, useState } from "react"

const mono = new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Manila",hour:"numeric",minute:"2-digit"})

export function Sprite({rect:[x,y,w,h], className=""}) {
  return <i aria-hidden="true" className={"osSprite "+className} style={{
    aspectRatio:w+"/"+h, backgroundSize:1586/w*100+"% "+992/h*100+"%",
    backgroundPosition:x/(1586-w)*100+"% "+y/(992-h)*100+"%"
  }}/>
}

export function Clock(){
  const [time, setTime] = useState(()=>mono.format(new Date()))
  useEffect(()=>{
    let timer
    function scheduleMinute() {
      timer = setTimeout(() => {
        setTime(mono.format(new Date()))
        scheduleMinute()
      }, 60000 - Date.now() % 60000)
    }
    scheduleMinute()
    return () => clearTimeout(timer)
  },[])
  return <time title="Philippine time">{time}</time>
}
