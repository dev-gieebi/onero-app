import { useEffect, useState } from 'react'
import { useInView, easeOutQuart, RM } from '../hooks/motion'

/** Nombre qui compte jusqu'à sa valeur quand il apparaît à l'écran. */
export default function Counter({ to, duration = 1800 }) {
  const [ref, seen] = useInView(0.3)
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!seen) return
    const t0 = performance.now()
    const du = RM ? 1 : duration
    let raf
    const f = (t) => {
      const k = Math.min(1, (t - t0) / du)
      setV(Math.round(to * easeOutQuart(k)))
      if (k < 1) raf = requestAnimationFrame(f)
    }
    raf = requestAnimationFrame(f)
    return () => cancelAnimationFrame(raf)
  }, [seen, to, duration])
  return <span ref={ref}>{v.toLocaleString('fr-FR')}</span>
}
