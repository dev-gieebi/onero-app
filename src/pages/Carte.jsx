import { useState } from 'react'
import { useReveal } from '../hooks/motion'
import { Icon, Kick, Split } from '../components/Ui'
import GessCard from '../components/GessCard'
import { FAQ, STEPS } from '../data/content'

const INCL = [
  ['qr', 'QR code chiffré et signé', 'Il ne montre jamais votre solde'],
  ['bank', 'Portefeuille Onero_Bank ouvert', "Compte gratuit et crédit d'équipement à 2 %"],
  ['care', 'Santé et assurance', 'ONERO_CARE et micro-assurance GESCO'],
  ['shop', 'Achats et trajets moins chers', 'La Souveraine et Taxi Gab+'],
]

export default function Carte() {
  const ref = useReveal()
  const [open, setOpen] = useState(-1)
  return (
    <section ref={ref}>
      <div className="vh wrap">
        <Kick>Carte GESS</Kick>
        <Split as="h1" text="la carte qui ouvre tout." />
      </div>
      <section className="band" style={{ paddingTop: 10 }}>
        <div className="wrap cgrid">
          <div>
            <div className="stage"><GessCard interactive /></div>
            <p className="note">Carte d'exemple · cliquez pour la retourner</p>
          </div>
          <div>
            <p className="lead" data-r="">Une identité numérique pour votre foyer. Elle s'active une fois par an et donne accès à tout l'écosystème.</p>
            <div className="price" data-r="" style={{ color: 'var(--ink)' }}>15 000<small style={{ color: 'var(--mute)' }}>FCFA / an</small></div>
            <div className="incl">
              {INCL.map(([ic, b, s], i) => (
                <div key={b} data-r="" style={{ '--d': `${i * 80}ms` }}><span className="ic"><Icon id={ic} size={21} /></span><p><b>{b}</b><span>{s}</span></p></div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="band" style={{ background: 'var(--soft)' }}>
        <div className="wrap">
          <Kick>Le parcours</Kick>
          <Split text="quatre étapes, et c'est parti." />
          <div className="steps" data-r="">
            <div className="ln"><i /></div>
            {STEPS.map(([h, p], k) => (
              <div className="stp" style={{ '--k': k }} key={h}><div className="dt">{k + 1}</div><h3>{h}</h3><p>{p}</p></div>
            ))}
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <Kick>Questions fréquentes</Kick>
          <Split text="on vous répond." />
          <div className="faq">
            {FAQ.map(([q, a], i) => (
              <div className={`qa ${open === i ? 'op' : ''}`} key={q} data-r="" style={{ '--d': `${i * 60}ms` }}>
                <button aria-expanded={open === i} aria-controls={`an${i}`} onClick={() => setOpen(open === i ? -1 : i)}>{q}<i /></button>
                <div className="an" id={`an${i}`}><div><p>{a}</p></div></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </section>
  )
}
