import { useEffect, useRef, useState } from 'react'
import { useNav } from '../NavContext'
import { useReveal } from '../hooks/motion'
import { Btn, Icon, Kick, Split } from '../components/Ui'
import { SERVICES } from '../data/content'

/** Orbite : les 7 services tournent autour du logo ; le service choisi vient se placer à droite. */
function Orbit() {
  const { pendingSvc, clearSvc } = useNav()
  const [sel, setSel] = useState(pendingSvc ?? 0)
  const rot = useRef(-(pendingSvc ?? 0) * (360 / SERVICES.length))
  const [rotDeg, setRotDeg] = useState(rot.current)
  const [anim, setAnim] = useState(0)

  useEffect(() => { if (pendingSvc != null) clearSvc() }, [pendingSvc, clearSvc])

  const pick = (i) => {
    const n = (i + SERVICES.length) % SERVICES.length
    const target = -n * (360 / SERVICES.length)
    const d = ((((target - rot.current) % 360) + 540) % 360) - 180 // chemin le plus court
    rot.current += d
    setRotDeg(rot.current)
    setSel(n)
    setAnim((a) => a + 1)
  }
  const v = SERVICES[sel]

  return (
    <div className="wrap eco">
      <div className="orb" data-r="" style={{ '--rot': rotDeg + 'deg' }}>
        <div className="trk" /><div className="trk2" />
        <div className="ctr">
          <svg viewBox="-6 -6 522 584"><circle cx="252" cy="287" r="250" fill="none" stroke="currentColor" strokeWidth="3" />
            <g className="ib"><path d="M257 2A225 225 0 0 0 257 452Z" fill="currentColor" /><path d="M267 118A225 225 0 0 1 267 568Z" fill="#E30A17" /></g></svg>
        </div>
        {SERVICES.map((s, i) => (
          <button key={s.id} className={`node ${i === sel ? 'sel' : ''}`} style={{ '--a': `${(i * 360) / SERVICES.length}deg` }} aria-label={s.n} aria-pressed={i === sel} onClick={() => pick(i)}>
            <span className="ic"><Icon id={s.id} size={24} /></span><b>{s.n}</b>
          </button>
        ))}
      </div>
      <div className={`pan ${anim ? 'sw' : ''}`} key={anim} aria-live="polite">
        <div className="cat">{v.c} · {sel + 1} / {SERVICES.length}</div>
        <h2>{v.n}</h2>
        <p className="d">{v.d}</p>
        <ul>{v.p.map((x) => <li key={x}>{x}</li>)}</ul>
        <div className="navs">
          <button className="rb" onClick={() => pick(sel - 1)} aria-label="Service précédent"><Icon id="arrow" size={18} stroke={2} style={{ transform: 'scaleX(-1)' }} /></button>
          <button className="rb" onClick={() => pick(sel + 1)} aria-label="Service suivant"><Icon id="arrow" size={18} stroke={2} /></button>
          <Btn to="adherer" sm style={{ marginLeft: 8 }}>Activer ma carte</Btn>
        </div>
      </div>
    </div>
  )
}

const FLOW = [
  ['phone', 'Vous rechargez', 'Airtel Money ou Moov Money, confirmé sur votre téléphone'],
  ['bank', 'Onero_Bank', 'Solde, épargne et crédit 2 % dans votre portefeuille'],
  ['qr', 'Vous scannez', 'Le prestataire lit votre QR code, vous validez avec votre code'],
  ['store', 'Il est payé', 'Reversement sur son Mobile Money ou son compte Bamboo EMF'],
]

export default function Ecosysteme() {
  const ref = useReveal()
  return (
    <section ref={ref}>
      <div className="vh wrap">
        <Kick>L'écosystème Onero</Kick>
        <Split as="h1" text="un seul réseau, sept services." />
        <p className="lead" data-r="" style={{ '--d': '300ms' }}>Chaque service se branche sur votre carte GESS et votre portefeuille Onero_Bank. Choisissez un service pour voir ce qu'il change pour votre foyer.</p>
      </div>
      <section className="band" style={{ paddingTop: 20 }}><Orbit /></section>
      <section className="band" style={{ background: 'var(--soft)' }}>
        <div className="wrap">
          <Kick>Le circuit</Kick>
          <Split text="l'argent reste dans la communauté." />
          <p className="lead" data-r="" style={{ marginTop: 20 }}>Vous rechargez par Mobile Money, vous dépensez chez nos prestataires agréés, et ils sont payés chaque jour. Le crédit à 2 % ne se retire pas en espèces : il fait vivre le réseau.</p>
          <div className="flow" data-r="">
            <i className="pk" /><i className="pk" /><i className="pk" />
            {FLOW.map(([ic, h, p]) => (
              <div className="fs" key={h}><div className="ic"><Icon id={ic} size={28} /></div><div><h3>{h}</h3><p>{p}</p></div></div>
            ))}
          </div>
        </div>
      </section>
      <section className="band cta"><Split text="prêts à entrer dans le réseau ?" /><Btn to="adherer" data-r="">Activer ma carte</Btn></section>
    </section>
  )
}
