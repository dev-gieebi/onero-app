import { useState } from 'react'
import { useReveal } from '../hooks/motion'
import { Btn, Kick, Split } from '../components/Ui'
import { HUBS, CONTACT } from '../data/content'

export default function Hubs() {
  const ref = useReveal()
  const [sel, setSel] = useState(0)
  return (
    <section ref={ref}>
      <div className="vh wrap">
        <Kick>Grand Libreville</Kick>
        <Split as="h1" text="cinq hubs pour commencer." />
        <p className="lead" data-r="" style={{ '--d': '300ms' }}>Nous démarrons au plus près des familles. Nos agents viennent jusqu'à vous pour inscrire votre foyer, même là où le réseau est faible.</p>
      </div>
      <section className="band" style={{ paddingTop: 20 }}>
        <div className="wrap hgrid">
          <div className="map" data-r="">
            <svg viewBox="0 0 640 460" role="img" aria-label="Schéma des hubs Onero autour de Libreville">
              <path className="sea" d="M0 0H150C162 50 140 95 176 128C206 152 160 182 158 214C156 252 186 270 178 304C170 346 122 392 96 460H0Z" />
              <g className="wv"><path d="M30 80q14-8 28 0t28 0" /><path d="M40 200q14-8 28 0t28 0" /><path d="M20 320q14-8 28 0t28 0" /><path d="M60 400q14-8 28 0t28 0" /></g>
              <path className="rd" d="M196 214C250 210 290 206 340 206S470 260 530 300" />
              <path className="rd" d="M198 214C196 180 196 160 204 140S170 70 150 44" />
              <path className="rd" d="M196 216C200 250 204 270 206 292" />
              <text className="sl" x="168" y="34">Cocobeach</text><circle cx="150" cy="44" r="5" fill="var(--mute)" />
              <text className="sl" x="40" y="250">Océan Atlantique</text>
              {HUBS.map((h, i) => (
                <g key={h.c} className={`pin ${sel === i ? 'sel' : ''}`} tabIndex={0} role="button" aria-label={h.n}
                  onClick={() => setSel(i)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSel(i) } }}>
                  <circle className="pl" cx={h.x} cy={h.y} r="12" />
                  <circle cx={h.x} cy={h.y} r="20" fill="transparent" />
                  <circle className="pc" cx={h.x} cy={h.y} r="9" />
                  <circle cx={h.x} cy={h.y} r="3.5" fill="var(--bg)" />
                  <text className="lbl" x={h.x + h.lx} y={h.y + h.ly}>{h.n}</text>
                </g>
              ))}
            </svg>
            <span className="cap">Schéma indicatif, pas à l'échelle</span>
          </div>
          <div className="hl">
            {HUBS.map((h, i) => (
              <button key={h.c} className={`hb ${sel === i ? 'sel' : ''}`} data-r="" style={{ '--d': `${i * 70}ms` }} onClick={() => setSel(i)}>
                <span className="cd">{h.c}</span><div><b>{h.n}</b><span>{h.t}</span></div>
              </button>
            ))}
          </div>
        </div>
      </section>
      <section className="band dark on-dark cta">
        <Split text="un agent peut venir chez vous." />
        <p className="lead" data-r="" style={{ margin: '0 auto 30px' }}>Appelez-nous au {CONTACT.phone} ou laissez votre demande en ligne.</p>
        <Btn to="adherer" data-r="">Faire ma demande</Btn>
      </section>
    </section>
  )
}
