import { useEffect, useRef } from 'react'
import { RM } from '../hooks/motion'

/** Curseur sur mesure (point rouge + anneau qui suit) et boutons « aimantés ». Souris uniquement. */
export default function Cursor() {
  const wrap = useRef(null), dot = useRef(null), ring = useRef(null)
  useEffect(() => {
    if (RM || !window.matchMedia('(pointer:fine)').matches) return
    let cx = -200, cy = -200, rx = -200, ry = -200, raf
    const move = (e) => {
      cx = e.clientX; cy = e.clientY
      dot.current.style.transform = `translate(${cx}px,${cy}px)`
      wrap.current.classList.toggle('hv', !!e.target.closest('a,button,.chip,.pin,input[type=range],.card3,.hb'))
      // aimant
      const m = e.target.closest('.mag')
      document.querySelectorAll('.mag.mg').forEach((x) => { if (x !== m) { x.classList.remove('mg'); x.style.transform = '' } })
      if (m) {
        const r = m.getBoundingClientRect()
        m.classList.add('mg')
        m.style.transition = 'transform .2s'
        m.style.transform = `translate(${(cx - r.left - r.width / 2) * 0.25}px,${(cy - r.top - r.height / 2) * 0.35}px)`
      }
    }
    const loop = () => {
      rx += (cx - rx) * 0.18; ry += (cy - ry) * 0.18
      ring.current.style.transform = `translate(${rx}px,${ry}px)`
      raf = requestAnimationFrame(loop)
    }
    const leave = () => { cx = cy = -200 }
    addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)
    raf = requestAnimationFrame(loop)
    return () => { removeEventListener('pointermove', move); document.removeEventListener('pointerleave', leave); cancelAnimationFrame(raf) }
  }, [])
  return (
    <div className="cur" ref={wrap} aria-hidden="true">
      <i className="cr" ref={ring} /><i className="cd" ref={dot} />
    </div>
  )
}
