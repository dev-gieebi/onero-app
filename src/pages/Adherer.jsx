import { useRef, useState } from 'react'
import { useReveal, RM } from '../hooks/motion'
import { Btn, Icon, Kick, Split } from '../components/Ui'
import GessCard from '../components/GessCard'
import { HUBS, CONTACT } from '../data/content'

const opOf = (n) => (/^07[47]/.test(n) ? 'Airtel Money' : /^06[26]/.test(n) ? 'Moov Money' : '')
const fmtPhone = (d) => d.replace(/^(\d{3})(\d{0,2})(\d{0,2})(\d{0,2}).*/, (m, a, b, c, f) => [a, b, c, f].filter(Boolean).join(' '))

function Burst() {
  const dots = useRef(Array.from({ length: 36 }, (_, i) => {
    const a = Math.random() * Math.PI * 2, d = 140 + Math.random() * 260, c = ['#000', '#E30A17', '#fff'][i % 3]
    return { c, tx: Math.cos(a) * d, ty: Math.sin(a) * d, dl: Math.random() * 0.2 }
  })).current
  return (
    <div className="burst">
      {dots.map((x, i) => <i key={i} style={{ background: x.c, border: x.c === '#fff' ? '1.5px solid #000' : 0, '--tx': x.tx + 'px', '--ty': x.ty + 'px', animationDelay: x.dl + 's' }} />)}
    </div>
  )
}

export default function Adherer() {
  const ref = useReveal()
  const formRef = useRef(null)
  const [st, setSt] = useState(0)
  const [f, setF] = useState({ prenom: '', nom: '', tel: '', hub: 0, ad: 1, en: 0, op: 'Airtel Money', ok: false })
  const [err, setErr] = useState({})
  const [done, setDone] = useState(null)
  const set = (k, v) => setF((s) => ({ ...s, [k]: v }))
  const digits = f.tel.replace(/\D/g, '')
  const detected = opOf(digits)

  const onTel = (e) => {
    const d = e.target.value.replace(/\D/g, '').slice(0, 9)
    const o = opOf(d)
    setF((s) => ({ ...s, tel: fmtPhone(d), op: o || s.op }))
  }
  const valid = () => {
    if (st === 0) {
      const e = { prenom: !f.prenom.trim(), nom: !f.nom.trim(), tel: !/^0(6[26]|7[47])\d{6}$/.test(digits) }
      setErr(e)
      return !e.prenom && !e.nom && !e.tel
    }
    if (st === 3) { setErr({ ok: !f.ok }); return f.ok }
    return true
  }
  const goStep = (n) => {
    setSt(n)
    const top = formRef.current.getBoundingClientRect().top + scrollY - 100
    if (scrollY > top) scrollTo({ top, behavior: RM ? 'auto' : 'smooth' })
  }
  const submit = (e) => {
    e.preventDefault()
    if (!valid()) return
    if (st < 3) return goStep(st + 1)
    // TODO : brancher ici l'API Onero (POST /api/v1/members) quand le backend sera prêt.
    const A = 'ABCDEF0123456789'
    let r = ''
    for (let i = 0; i < 6; i++) r += A[Math.floor(Math.random() * 16)]
    setDone({ id: `ONR-${HUBS[f.hub].c}-26-${r}`, seed: 977 * 17 + r.charCodeAt(0) })
    goStep(4)
  }
  const hub = HUBS[f.hub]
  const label = st === 3 ? 'Envoyer ma demande' : 'Continuer'

  return (
    <section ref={ref}>
      <div className="vh wrap">
        <Kick>Adhésion</Kick>
        <Split as="h1" text="activons votre carte." />
        <p className="lead" data-r="" style={{ '--d': '300ms' }}>Trois minutes pour faire votre demande. Un agent Onero vous rappelle pour vérifier votre identité.</p>
      </div>
      <section className="band" style={{ paddingTop: 20 }}>
        <div className="wrap fgrid">
          <form className="form" ref={formRef} noValidate data-r="" onSubmit={submit}>
            <div className="pgs">{[0, 1, 2, 3].map((i) => <i key={i} className={i <= Math.min(st, 3) ? 'd' : ''} />)}</div>

            {st === 0 && (
              <div className="fst act">
                <p className="stl">Étape 1 sur 4</p><h3>Qui êtes-vous ?</h3>
                <div className="two">
                  <div className={`fld ${err.prenom ? 'err' : ''}`}><label htmlFor="fp">Prénom</label><input id="fp" autoComplete="given-name" value={f.prenom} onChange={(e) => set('prenom', e.target.value)} /><span className="e">Indiquez votre prénom.</span></div>
                  <div className={`fld ${err.nom ? 'err' : ''}`}><label htmlFor="fn">Nom</label><input id="fn" autoComplete="family-name" value={f.nom} onChange={(e) => set('nom', e.target.value)} /><span className="e">Indiquez votre nom.</span></div>
                </div>
                <div className={`fld ${err.tel ? 'err' : ''}`}>
                  <label htmlFor="ft">Téléphone</label>
                  <div className="ph"><span>+241</span><input id="ft" inputMode="tel" placeholder="077 80 05 73" autoComplete="tel-national" value={f.tel} onChange={onTel} /></div>
                  <span className="e">Numéro Airtel (074, 077) ou Moov (062, 066) à 9 chiffres.</span>
                  <span className="opd">{detected && `Opérateur détecté : ${detected}`}</span>
                </div>
              </div>
            )}

            {st === 1 && (
              <div className="fst act">
                <p className="stl">Étape 2 sur 4</p><h3>Votre foyer</h3>
                <p className="stl" style={{ marginBottom: 10 }}>Hub le plus proche</p>
                <div className="chips">
                  {HUBS.map((h, i) => (
                    <label className="chip" key={h.c}><input type="radio" name="hub" checked={f.hub === i} onChange={() => set('hub', i)} /><span>{h.n}<em>{h.c}</em></span></label>
                  ))}
                </div>
                <p className="stl" style={{ margin: '22px 0 10px' }}>Composition du foyer</p>
                {[['ad', 'Adultes', 1], ['en', 'Enfants', 0]].map(([k, l, min]) => (
                  <div className="cnt2" key={k}><span>{l}</span><div>
                    <button type="button" aria-label={`Moins (${l})`} onClick={() => set(k, Math.max(min, f[k] - 1))}>−</button>
                    <output>{f[k]}</output>
                    <button type="button" aria-label={`Plus (${l})`} onClick={() => set(k, Math.min(15, f[k] + 1))}>+</button>
                  </div></div>
                ))}
              </div>
            )}

            {st === 2 && (
              <div className="fst act">
                <p className="stl">Étape 3 sur 4</p><h3>Comment payer ?</h3>
                <div className="chips">
                  {[['Airtel Money', '074 · 077'], ['Moov Money', '062 · 066']].map(([o, p]) => (
                    <label className="chip" key={o}><input type="radio" name="op" checked={f.op === o} onChange={() => set('op', o)} /><span>{o}<em>{p}</em></span></label>
                  ))}
                </div>
                <p className="lead" style={{ fontSize: 15, marginTop: 20 }}>Après vérification de votre identité, vous recevez une demande de paiement de 15 000 FCFA sur votre téléphone. Vous la validez avec votre code secret.</p>
              </div>
            )}

            {st === 3 && (
              <div className="fst act">
                <p className="stl">Étape 4 sur 4</p><h3>On vérifie ensemble</h3>
                <div className="recap">
                  {[['Nom', `${f.prenom.trim()} ${f.nom.trim()}`], ['Téléphone', `+241 ${f.tel}`], ['Hub', hub.n],
                    ['Foyer', `${f.ad} adulte${f.ad > 1 ? 's' : ''}, ${f.en} enfant${f.en > 1 ? 's' : ''}`], ['Paiement', f.op], ['Montant', '15 000 FCFA / an']]
                    .map(([a, b]) => <div key={a}><span>{a}</span><b>{b}</b></div>)}
                </div>
                <label className="ck"><input type="checkbox" checked={f.ok} onChange={(e) => set('ok', e.target.checked)} /> J'accepte qu'Onero utilise ces informations pour traiter ma demande, dans le respect de la loi n°025/2023 sur la protection des données personnelles.</label>
                {err.ok && <p style={{ color: 'var(--red)', fontSize: 13 }}>Cochez la case pour continuer.</p>}
              </div>
            )}

            {st === 4 && done && (
              <div className="fst act"><div className="done">
                <div className="stage"><GessCard interactive name={`${f.prenom.trim()} ${f.nom.trim()}`} id={done.id} seed={done.seed} className="pop" /></div>
                <h3>Bienvenue dans le réseau, {f.prenom.trim()}.</h3>
                <p>Votre demande est prête. Un agent du hub {hub.n} vous appelle pour vérifier votre identité, puis vous recevez la demande de paiement {f.op}.</p>
                <p style={{ fontSize: 13, marginTop: 14 }}>Version de démonstration : aucune donnée n'est encore transmise.</p>
              </div></div>
            )}

            {st < 4 && (
              <div className="fnav">
                <button type="button" className="back" style={{ visibility: st > 0 ? 'visible' : 'hidden' }} onClick={() => goStep(st - 1)}>Retour</button>
                <Btn type="submit" key={label}>{label}</Btn>
              </div>
            )}
            {st === 4 && <Burst />}
          </form>

          <aside className="aside">
            <div className="box k on-dark" data-r="" style={{ '--d': '100ms' }}><p style={{ color: '#aaa', fontSize: 14 }}>Activation carte GESS</p><div className="price">15 000<small>FCFA / an</small></div><p style={{ color: '#aaa', fontSize: 14 }}>Payable par Airtel Money ou Moov Money.</p></div>
            <div className="box" data-r="" style={{ '--d': '200ms' }}>
              <h3>Nous joindre</h3>
              <div className="row2"><Icon id="phone" size={22} /><div><b><a href={CONTACT.phoneHref}>{CONTACT.phone}</a></b><span>Appelez-nous</span></div></div>
              <div className="row2"><Icon id="pin" size={22} /><div><b>{CONTACT.address}</b><span>Gabon</span></div></div>
              <div className="row2"><Icon id="web" size={22} /><div><b><a href={CONTACT.siteHref}>{CONTACT.site}</a></b><span>Site officiel</span></div></div>
            </div>
          </aside>
        </div>
      </section>
    </section>
  )
}
