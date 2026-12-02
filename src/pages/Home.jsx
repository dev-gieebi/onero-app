import { useEffect, useRef, useState } from 'react'
import { useNav } from '../NavContext'
import { useReveal, useInView, RM, easeInOutCubic } from '../hooks/motion'
import { Btn, Icon, Kick, Link, Split } from '../components/Ui'
import Counter from '../components/Counter'
import GessCard from '../components/GessCard'
import { SERVICES } from '../data/content'

/* ---------- Héros : logo géant qui suit la souris et se sépare au scroll ---------- */
function Hero() {
  const art = useRef(null), pB = useRef(null), pR = useRef(null)
  useEffect(() => {
    if (RM) return
    let mx = 0, my = 0, tx = 0, ty = 0, raf
    const pm = (e) => { tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5 }
    const loop = () => {
      mx += (tx - mx) * 0.06; my += (ty - my) * 0.06
      const s = Math.min(scrollY, innerHeight) / innerHeight
      if (pB.current) {
        pB.current.style.transform = `translate(${-mx * 26 - s * 140}px,${-my * 26 - s * 120}px)`
        pR.current.style.transform = `translate(${mx * 26 + s * 140}px,${my * 26 + s * 120}px)`
        art.current.style.transform = `rotate(${mx * 6}deg)`
        art.current.style.opacity = 1 - s * 0.9
      }
      raf = requestAnimationFrame(loop)
    }
    addEventListener('pointermove', pm, { passive: true })
    raf = requestAnimationFrame(loop)
    return () => { removeEventListener('pointermove', pm); cancelAnimationFrame(raf) }
  }, [])

  return (
    <div className="hero">
      <div className="art" ref={art} aria-hidden="true">
        <div className="halo">
          <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="49" fill="none" stroke="currentColor" strokeWidth=".2" strokeDasharray="1 2" /></svg>
          <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth=".25" strokeDasharray="8 4 1 4" /></svg>
        </div>
        <div className="orbit"><i className="o1" /><i className="o2" /><i className="o3" /></div>
        <svg viewBox="-6 -6 522 584">
          <circle className="ring" cx="252" cy="287" r="250" />
          <g className="ib"><g ref={pB}><path d="M257 2A225 225 0 0 0 257 452Z" fill="currentColor" /><rect x="247" y="452" width="6" height="85" fill="currentColor" /></g></g>
          <g className="ir"><g ref={pR}><path d="M267 118A225 225 0 0 1 267 568Z" fill="#E30A17" /><rect x="269" y="37" width="6" height="81" fill="#E30A17" /></g></g>
        </svg>
      </div>
      <Split as="h1" text="Ensemble, et plus loin." />
      <p className="lead" data-r="" style={{ '--d': '500ms' }}>Onero réunit les familles du Grand Libreville autour d'une seule carte. Santé, épargne, crédit, courses et transport : tout passe par la carte GESS.</p>
      <div className="ctas" data-r="" style={{ '--d': '650ms' }}>
        <Btn to="adherer">Activer ma carte</Btn>
        <Btn to="ecosysteme" ghost>Découvrir l'écosystème</Btn>
      </div>
      <div className="meta">
        <div><b>15 000 FCFA / an</b>Activation de la carte GESS</div>
        <a href="#gess-anchor" className="cue" aria-label="Défiler" onClick={(e) => { e.preventDefault(); document.getElementById('gess-anchor')?.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }) }} />
        <div style={{ textAlign: 'right' }}><b>Airtel Money · Moov Money</b>Paiement depuis votre téléphone</div>
      </div>
    </div>
  )
}

/* ---------- Bandeaux croisés ---------- */
function Marquee() {
  const row = (items) => (
    <div className="tr">{items.map((t, i) => <span key={i} style={{ display: 'contents' }}><span>{t}</span><em>●</em></span>)}</div>
  )
  const a = ['Justice', 'Travail', 'Solidarité', 'Ensemble, et plus loin']
  const b = ['Onero_Bank', 'ONERO_CARE', 'GESCO', 'GreenBox', 'La Souveraine', 'Taxi Gab+']
  return (
    <div className="mq" aria-hidden="true">
      <div className="row k">{row(a)}{row(a)}</div>
      <div className="row rr">{row(b)}{row(b)}</div>
    </div>
  )
}

/* ---------- Comparateur GEF → GESS (glisser) ---------- */
function Compare() {
  const [p, setP] = useState(50)
  const [used, setUsed] = useState(false)
  const [ref, seen] = useInView(0.3)
  const userRef = useRef(false)

  useEffect(() => {
    if (!seen || RM) return
    const keys = [[0, 50], [900, 82], [2000, 18], [3000, 50]]
    const t0 = performance.now() + 400
    let raf
    const f = (t) => {
      if (userRef.current) return
      const dt = t - t0
      if (dt < 0) { raf = requestAnimationFrame(f); return }
      let v = 50
      for (let i = 1; i < keys.length; i++) {
        if (dt <= keys[i][0]) {
          const [a0, a1] = keys[i - 1], [b0, b1] = keys[i]
          v = a1 + (b1 - a1) * easeInOutCubic((dt - a0) / (b0 - a0))
          break
        }
      }
      setP(dt > 3000 ? 50 : v)
      if (dt <= 3000) raf = requestAnimationFrame(f)
    }
    raf = requestAnimationFrame(f)
    return () => cancelAnimationFrame(raf)
  }, [seen])

  return (
    <div className={`cmp ${used ? 'used' : ''}`} ref={ref} data-r="" style={{ '--p': p + '%' }}>
      <div className="sd gef"><span className="big">GEF</span><div className="ct"><small>Statut actuel</small><h3>GEF</h3><p className="def">Gabonais Économiquement Fragile</p>
        <ul>{['Vivre au jour le jour', 'Risque sanitaire permanent', 'Isolement économique', 'Dépendance au marché'].map((t) => <li key={t}><i>✕</i>{t}</li>)}</ul></div></div>
      <div className="sd gess"><span className="big">GESS</span><div className="ct"><small>Nouvelle réalité</small><h3>GESS</h3><p className="def">Gabonais Économiquement &amp; Socialement Stable</p>
        <ul>{['Revenu récurrent garanti', 'Bouclier sanitaire digital', "Pouvoir d'achat boosté", 'Autonomie & solidarité'].map((t) => <li key={t}><i>✓</i>{t}</li>)}</ul></div></div>
      <div className="hd"><b>‹ ›</b></div>
      <input type="range" min="0" max="100" value={Math.round(p)} aria-label="Comparer GEF et GESS"
        onChange={(e) => { userRef.current = true; setUsed(true); setP(+e.target.value) }} />
      <span className="hint">Glissez pour voir la transformation</span>
    </div>
  )
}

/* ---------- Citation qui s'allume mot par mot ---------- */
function Quote() {
  const ref = useRef(null)
  const words = 'Ce que la communauté donne, la communauté reçoit.'.split(' ')
  const [lit, setLit] = useState(0)
  useEffect(() => {
    const on = () => {
      const r = ref.current?.getBoundingClientRect()
      if (!r) return
      const k = Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (r.height * 0.7)))
      setLit(Math.round(k * words.length))
    }
    addEventListener('scroll', on, { passive: true }); on()
    return () => removeEventListener('scroll', on)
  }, [words.length])
  return (
    <section className="band quote" ref={ref}>
      <div className="kick">Notre principe</div>
      <p className="qt">{words.map((w, i) => <span key={i}><span className={i < lit ? 'lit' : ''}>{w}</span>{' '}</span>)}</p>
      <p className="by">Justice · Travail · Solidarité</p>
    </section>
  )
}

export default function Home() {
  const ref = useReveal()
  const { go } = useNav()
  const spot = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', e.clientX - r.left + 'px')
    e.currentTarget.style.setProperty('--y', e.clientY - r.top + 'px')
  }
  return (
    <section ref={ref}>
      <Hero />
      <Marquee />

      <section className="band" id="gess-anchor">
        <div className="wrap">
          <Kick>Le changement de statut</Kick>
          <Split text="de la fragilité à la stabilité." />
          <p className="lead" data-r="" style={{ '--d': '200ms', marginTop: 20 }}>Aujourd'hui, beaucoup de familles vivent au jour le jour. Avec la carte GESS, le foyer entre dans un réseau qui protège, épargne et fait circuler l'argent entre nous.</p>
          <Compare />
          <div className="stats">
            <div className="st" data-r=""><div className="n">−<Counter to={30} /><small>%</small></div><p>jusqu'à 30 % d'économie sur l'alimentaire et le transport</p></div>
            <div className="st" data-r="" style={{ '--d': '100ms' }}><div className="n"><Counter to={2} /><small>%</small></div><p>de taux sur le crédit d'équipement</p></div>
            <div className="st" data-r="" style={{ '--d': '200ms' }}><div className="n"><Counter to={3} /><small>M FCFA</small></div><p>par an, au plus, avec le portefeuille Ambassadeur</p></div>
            <div className="st" data-r="" style={{ '--d': '300ms' }}><div className="n"><Counter to={15000} /><small>FCFA</small></div><p>par an pour activer votre carte GESS</p></div>
          </div>
        </div>
      </section>

      <section className="band" style={{ background: 'var(--soft)' }}>
        <div className="wrap">
          <div className="hrow">
            <div><Kick>L'écosystème Onero</Kick><Split text="une carte, tout un réseau." /></div>
            <Btn to="ecosysteme" ghost sm data-r="">Voir les 7 services</Btn>
          </div>
          <div className="svc">
            {SERVICES.map((v, i) => (
              <button key={v.id} className="sv" data-r="" style={{ '--d': `${i * 70}ms` }} onPointerEnter={spot} onClick={() => go('ecosysteme', { svc: i })}>
                <span className="ic"><Icon id={v.id} /></span><small>{v.c}</small><h3>{v.n}</h3><p>{v.s}</p>
              </button>
            ))}
            <Link to="ecosysteme" className="sv all" data-r="" style={{ '--d': '490ms' }}><h3>Tout l'écosystème</h3><span className="ic"><Icon id="arrow" size={16} stroke={2} /></span></Link>
          </div>
        </div>
      </section>

      <section className="band dark on-dark">
        <div className="wrap teaser">
          <div>
            <Kick>Carte GESS</Kick>
            <Split text="votre carte. votre réseau." />
            <p className="lead" data-r="" style={{ marginTop: 20 }}>Votre photo, votre identifiant Onero et un QR code sécurisé. Vous la présentez chez un prestataire agréé, il scanne, vous payez. Même sans connexion pour les petits montants.</p>
            <div className="price" data-r="">15 000<small>FCFA / an</small></div>
            <div data-r="" style={{ marginTop: 26 }}><Btn to="carte">Découvrir la carte</Btn></div>
          </div>
          <div className="stage" data-r=""><GessCard float /></div>
        </div>
      </section>

      <Quote />
    </section>
  )
}
