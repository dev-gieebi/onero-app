import { useEffect, useRef, useState } from 'react'
import { RM } from '../hooks/motion'

/** Intro : le cercle se dessine, les deux demi-disques se rejoignent, puis l'écran s'ouvre en deux. */
export default function Loader({ onDone }) {
  const [pct, setPct] = useState(0)
  const [phase, setPhase] = useState(RM ? 'gone' : '')
  const fin = useRef(false)

  const reveal = () => {
    if (fin.current) return
    fin.current = true
    onDone()
    setPhase('go')
    setTimeout(() => setPhase('go gone'), 1200)
  }

  useEffect(() => {
    if (RM) { onDone(); return }
    const t0 = performance.now(), D = 1900
    let raf
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / D)
      setPct(1 - Math.pow(1 - k, 3))
      if (k < 1 && !fin.current) raf = requestAnimationFrame(tick)
      else setTimeout(reveal, 250)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div id="ld" className={phase} aria-hidden="true" onClick={reveal}>
      <div className="p a" /><div className="p b" />
      <div className="in">
        <svg viewBox="-6 -6 522 584">
          <circle className="cc" cx="252" cy="287" r="250" fill="none" stroke="currentColor" strokeWidth="3" />
          <g className="lb"><path d="M257 2A225 225 0 0 0 257 452Z" fill="currentColor" /><rect x="247" y="452" width="6" height="85" fill="currentColor" /></g>
          <g className="lr"><path d="M267 118A225 225 0 0 1 267 568Z" fill="#E30A17" /><rect x="269" y="37" width="6" height="81" fill="#E30A17" /></g>
        </svg>
        <div className="bar"><i style={{ transform: `scaleX(${pct})` }} /></div>
        <div className="cnt">{Math.round(pct * 100)} %</div>
      </div>
    </div>
  )
}
