import { useMemo, useRef, useState } from 'react'
import { RM } from '../hooks/motion'
import { wmDark, wmLight } from './Ui'

/** QR décoratif (motif pseudo-aléatoire stable selon `seed`, avec les 3 repères d'angle). */
export function QR({ seed = 7 }) {
  const cells = useMemo(() => {
    let s = seed
    const r = () => (s = (s * 16807) % 2147483647) / 2147483647
    const out = []
    for (let y = 0; y < 21; y++)
      for (let x = 0; x < 21; x++) {
        if ((x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12)) continue
        if (r() > 0.52) out.push([x, y])
      }
    return out
  }, [seed])
  const finder = (x, y) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width="7" height="7" fill="#000" />
      <rect x={x + 1} y={y + 1} width="5" height="5" fill="#fff" />
      <rect x={x + 2} y={y + 2} width="3" height="3" fill="#000" />
    </g>
  )
  return (
    <svg viewBox="0 0 21 21" shapeRendering="crispEdges">
      {cells.map(([x, y]) => <rect key={`${x}.${y}`} x={x} y={y} width="1.02" height="1.02" fill="#000" />)}
      {finder(0, 0)}{finder(14, 0)}{finder(0, 14)}
    </svg>
  )
}

/**
 * Carte GESS en 3D.
 * interactive : s'incline sous la souris et se retourne au clic.
 * float : flotte doucement (animation CSS).
 */
export default function GessCard({ name = 'Awa Moussavou', id = 'ONR-AKD-26-8F92A1', seed = 7, interactive, float, className = '', style }) {
  const ref = useRef(null)
  const [fl, setFl] = useState(false)

  const move = (e) => {
    if (!interactive || RM) return
    const c = ref.current, r = c.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
    c.style.transition = 'transform .15s'
    c.style.transform = `rotateY(${(fl ? 180 : 0) + (x - 0.5) * 24}deg) rotateX(${(0.5 - y) * 18}deg)`
    c.querySelectorAll('.shine').forEach((s) => { s.style.setProperty('--mx', x * 100 + '%'); s.style.setProperty('--my', y * 100 + '%') })
  }
  const leave = () => {
    if (!interactive) return
    ref.current.style.transition = ''
    ref.current.style.transform = `rotateY(${fl ? 180 : 0}deg)`
  }
  const flip = () => {
    if (!interactive) return
    const n = !fl
    setFl(n)
    ref.current.style.transition = 'transform 1s var(--out)'
    ref.current.style.transform = `rotateY(${n ? 180 : 0}deg)`
  }

  return (
    <div
      ref={ref}
      className={`card3 ${float ? 'float' : ''} ${className}`}
      style={style}
      onPointerMove={move}
      onPointerLeave={leave}
      onClick={flip}
      {...(interactive ? { role: 'button', tabIndex: 0, 'aria-label': 'Retourner la carte', onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip() } } } : {})}
    >
      <div className="fc fr">
        <div className="ring2" /><div className="disc" />
        <div className="tp"><img src={wmLight} alt="" /><span>Carte GESS</span></div>
        <span className="act">Active</span>
        <div className="chip" />
        <div className="nm">Membre<b>{name}</b><em>{id}</em></div>
        <div className="qr"><QR seed={seed} /></div>
        <div className="shine" />
      </div>
      <div className="fc bk">
        <div className="strip" /><div className="rl" />
        <div className="tx"><b>Ensemble, et plus loin.</b>Présentez cette carte chez un prestataire agréé Onero. Le QR code est chiffré et signé : il ne contient jamais votre solde.</div>
        <div className="ft"><img src={wmDark} alt="" /><span>+241 077 800 573<br />onero-gabon.com</span></div>
        <div className="shine" />
      </div>
    </div>
  )
}
