import { useEffect, useRef, useState } from 'react'
import { useNav } from '../NavContext'
import { useReveal, RM } from '../hooks/motion'
import { Btn, Icon, Link, Split, Symbol } from '../components/Ui'
import Counter from '../components/Counter'
import GessCard, { QR } from '../components/GessCard'
import { HUBS } from '../data/content'

/* Rôles du cahier des charges (RBAC) : membre, prestataire agréé, agent terrain, administration. */
const ROLES = [
  { k: 'membre', n: 'Membre', d: 'Carte GESS, portefeuille, santé', ic: 'bank', who: 'Awa Moussavou', hi: 'bonjour, awa.' },
  { k: 'prestataire', n: 'Prestataire agréé', d: 'Encaissements et reversements', ic: 'store', who: 'Boutique Nkembo', hi: 'bonjour, nkembo.' },
  { k: 'agent', n: 'Agent terrain', d: 'Pointage, enrôlements, GreenBox', ic: 'pin', who: 'Jean Mba', hi: 'bonjour, jean.' },
  { k: 'admin', n: 'Administration', d: 'Cockpit ONG & OGS', ic: 'gesco', who: 'Cockpit Onero', hi: 'cockpit onero.' },
]
const fcfa = (n) => n.toLocaleString('fr-FR') + ' FCFA'

/* ======================= CONNEXION ======================= */
function Login({ onLogin }) {
  const [role, setRole] = useState('membre')
  const [ident, setIdent] = useState('')
  const [pin, setPin] = useState(['', '', '', ''])
  const [mail, setMail] = useState('')
  const [pwd, setPwd] = useState('')
  const [err, setErr] = useState('')
  const [load, setLoad] = useState(false)
  const [forgot, setForgot] = useState(false)
  const pins = useRef([])
  const isAdmin = role === 'admin'

  const setDigit = (i, v) => {
    const d = v.replace(/\D/g, '').slice(-1)
    const n = [...pin]; n[i] = d; setPin(n)
    if (d && i < 3) pins.current[i + 1]?.focus()
  }
  const keyDigit = (i, e) => { if (e.key === 'Backspace' && !pin[i] && i > 0) pins.current[i - 1]?.focus() }
  const paste = (e) => {
    const d = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 4)
    if (d.length) { e.preventDefault(); setPin([0, 1, 2, 3].map((i) => d[i] || '')); pins.current[Math.min(d.length, 3)]?.focus() }
  }

  const submit = (e) => {
    e.preventDefault()
    if (isAdmin) {
      if (!/^\S+@\S+\.\S+$/.test(mail) || pwd.length < 6) return setErr('Indiquez un e-mail valide et un mot de passe d’au moins 6 caractères.')
    } else {
      const raw = ident.trim().toUpperCase()
      const okId = /^0(6[26]|7[47])\d{6}$/.test(raw.replace(/\D/g, '')) || /^ONR-[A-Z]{3}-\d{2}-[A-Z0-9]{6}$/.test(raw)
      if (!okId) return setErr('Numéro (074, 077, 062, 066…) ou identifiant ONR-XXX-26-XXXXXX attendu.')
      if (pin.join('').length !== 4) return setErr('Saisissez votre code PIN à 4 chiffres.')
    }
    setErr('')
    setLoad(true)
    // TODO : remplacer par l'appel API (POST /api/v1/auth/login → JWT access + refresh).
    setTimeout(() => onLogin(role), RM ? 10 : 1100)
  }

  return (
    <div className="lg">
      <div className="lg-art on-dark">
        <div className="lg-sym"><Symbol /><div className="orbit"><i className="o1" /><i className="o2" /><i className="o3" /></div></div>
        <div>
          <Split as="h1" text="votre espace onero." />
          <p className="lead" data-r="">Un seul accès pour les membres, les prestataires agréés, les agents terrain et l'équipe Onero.</p>
        </div>
      </div>
      <form className="lg-form" onSubmit={submit} noValidate data-r="">
        <p className="stl">Je me connecte en tant que</p>
        <div className="roles" role="radiogroup" aria-label="Type de compte">
          {ROLES.map((r) => (
            <button type="button" key={r.k} role="radio" aria-checked={role === r.k} className={`role ${role === r.k ? 'sel' : ''}`} onClick={() => { setRole(r.k); setErr('') }}>
              <span className="ic"><Icon id={r.ic} size={20} /></span><b>{r.n}</b><span>{r.d}</span>
            </button>
          ))}
        </div>

        <div className="lg-fields" key={isAdmin ? 'a' : 'b'}>
          {isAdmin ? (
            <>
              <div className="fld"><label htmlFor="lm">E-mail professionnel</label><input id="lm" type="email" autoComplete="username" value={mail} onChange={(e) => setMail(e.target.value)} placeholder="prenom.nom@onero-gabon.com" /></div>
              <div className="fld"><label htmlFor="lp">Mot de passe</label><input id="lp" type="password" autoComplete="current-password" value={pwd} onChange={(e) => setPwd(e.target.value)} /></div>
            </>
          ) : (
            <>
              <div className="fld"><label htmlFor="li">Téléphone ou identifiant Onero</label><input id="li" autoComplete="username" value={ident} onChange={(e) => setIdent(e.target.value)} placeholder="077 80 05 73 ou ONR-AKD-26-8F92A1" /></div>
              <div className="fld"><label htmlFor="pin0">Code PIN</label>
                <div className="pinb" onPaste={paste}>
                  {pin.map((d, i) => (
                    <input key={i} id={`pin${i}`} ref={(el) => (pins.current[i] = el)} inputMode="numeric" type="password" maxLength={1} aria-label={`Chiffre ${i + 1} du code`} value={d}
                      className={d ? 'full' : ''} onChange={(e) => setDigit(i, e.target.value)} onKeyDown={(e) => keyDigit(i, e)} />
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
        {err && <p className="lg-err" role="alert">{err}</p>}
        <button className={`btn lg-go ${load ? 'ld' : ''}`} type="submit" disabled={load}>
          <span className="t"><span data-t={load ? 'Connexion…' : 'Se connecter'}>{load ? 'Connexion…' : 'Se connecter'}</span></span>
          <span className="ar">{load ? <i className="spin" /> : <Icon id="arrow" size={16} stroke={2} />}</span>
        </button>
        <div className="lg-links">
          <button type="button" onClick={() => setForgot(!forgot)}>{isAdmin ? 'Mot de passe oublié ?' : 'Code PIN oublié ?'}</button>
          <Link to="adherer">Pas encore membre ? Activer ma carte</Link>
        </div>
        {forgot && <p className="lg-help">Appelez le +241 077 800 573 ou passez à votre hub : un agent vérifie votre identité et réinitialise votre accès.</p>}
        <p className="note" style={{ textAlign: 'left' }}>Démonstration : tout numéro valide et tout code à 4 chiffres ouvrent l'espace avec des données d'exemple.</p>
      </form>
    </div>
  )
}

/* ======================= ÉLÉMENTS COMMUNS ======================= */
function Panel({ title, action, children, className = '', d = 0 }) {
  return (
    <div className={`pn ${className}`} data-r="" style={{ '--d': `${d}ms` }}>
      {(title || action) && <div className="pn-h"><h3>{title}</h3>{action}</div>}
      {children}
    </div>
  )
}
function Kpi({ label, value, unit, sub, d, accent }) {
  return (
    <div className={`kpi ${accent ? 'ac' : ''}`} data-r="" style={{ '--d': `${d}ms` }}>
      <span>{label}</span>
      <b><Counter to={value} />{unit && <small>{unit}</small>}</b>
      {sub && <em>{sub}</em>}
    </div>
  )
}
function Meter({ value, max, label }) {
  const [w, setW] = useState(0)
  useEffect(() => { const t = setTimeout(() => setW((value / max) * 100), 300); return () => clearTimeout(t) }, [value, max])
  return (
    <div className="meter">
      <div className="mt-l"><span>{label}</span><b>{fcfa(value)} <em>/ {fcfa(max)}</em></b></div>
      <div className="mt-b"><i style={{ width: w + '%' }} /></div>
    </div>
  )
}
function Tx({ rows }) {
  return (
    <table className="tx stack">
      <thead><tr><th>Date</th><th>Opération</th><th>Moyen</th><th className="r">Montant</th></tr></thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>
            <td data-l="Date">{r[0]}</td><td data-l="Opération">{r[1]}</td><td data-l="Moyen">{r[2]}</td>
            <td data-l="Montant" className={`r ${r[3] > 0 ? 'pos' : ''}`}>{r[3] > 0 ? '+' : '−'}{fcfa(Math.abs(r[3]))}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
function Modal({ open, onClose, children, title }) {
  useEffect(() => {
    if (!open) return
    const k = (e) => e.key === 'Escape' && onClose()
    addEventListener('keydown', k)
    return () => removeEventListener('keydown', k)
  }, [open, onClose])
  if (!open) return null
  return (
    <div className="mdl" onClick={onClose}>
      <div className="mdl-in" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <button className="mdl-x" onClick={onClose} aria-label="Fermer">×</button>
        <h3>{title}</h3>
        {children}
      </div>
    </div>
  )
}

/* ======================= MEMBRE ======================= */
function Recharge({ onClose, onDone }) {
  const [amt, setAmt] = useState(10000)
  const [op, setOp] = useState('Airtel Money')
  const [phase, setPhase] = useState('form') // form → wait → ok
  const [left, setLeft] = useState(90)
  useEffect(() => {
    if (phase !== 'wait') return
    const iv = setInterval(() => setLeft((l) => Math.max(0, l - 1)), 1000)
    const ok = setTimeout(() => { setPhase('ok'); onDone(amt) }, RM ? 50 : 4200) // simulation du webhook SingPay
    return () => { clearInterval(iv); clearTimeout(ok) }
  }, [phase, amt, onDone])
  if (phase === 'wait') return (
    <div className="ussd">
      <svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" className="u-bg" /><circle cx="60" cy="60" r="52" className="u-fg" style={{ strokeDashoffset: 327 * (1 - left / 90) }} /></svg>
      <b>{left}s</b>
      <p>Validez la demande {op} de <strong>{fcfa(amt)}</strong> sur votre téléphone en saisissant votre code secret.</p>
    </div>
  )
  if (phase === 'ok') return (
    <div className="ussd ok">
      <div className="okc">✓</div>
      <p><strong>{fcfa(amt)}</strong> ajoutés à votre portefeuille.</p>
      <Btn onClick={onClose}>Terminer</Btn>
    </div>
  )
  return (
    <>
      <p className="stl">Montant</p>
      <div className="chips c3">{[5000, 10000, 25000].map((a) => <label className="chip" key={a}><input type="radio" checked={amt === a} onChange={() => setAmt(a)} /><span>{fcfa(a)}</span></label>)}</div>
      <p className="stl" style={{ marginTop: 18 }}>Opérateur</p>
      <div className="chips">{['Airtel Money', 'Moov Money'].map((o) => <label className="chip" key={o}><input type="radio" checked={op === o} onChange={() => setOp(o)} /><span>{o}</span></label>)}</div>
      <div style={{ marginTop: 24 }}><Btn onClick={() => setPhase('wait')}>Recharger {fcfa(amt)}</Btn></div>
    </>
  )
}

function SosButton() {
  const [p, setP] = useState(0)
  const [sent, setSent] = useState(false)
  const raf = useRef(0), t0 = useRef(0)
  const start = () => {
    if (sent) return
    t0.current = performance.now()
    const f = (t) => {
      const k = Math.min(1, (t - t0.current) / 1500)
      setP(k)
      if (k < 1) raf.current = requestAnimationFrame(f)
      else { setSent(true); navigator.vibrate?.(200) }
    }
    raf.current = requestAnimationFrame(f)
  }
  const stop = () => { cancelAnimationFrame(raf.current); if (!sent) setP(0) }
  return (
    <div className="sos">
      <button className={`sos-b ${sent ? 'sent' : ''}`} style={{ '--p': p }} onPointerDown={start} onPointerUp={stop} onPointerLeave={stop}
        onKeyDown={(e) => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) start() }} onKeyUp={stop} aria-label="SOS urgence : maintenir appuyé">
        <span>{sent ? '✓' : 'SOS'}</span>
      </button>
      <div>
        <b>{sent ? 'Alerte envoyée à la régulation' : 'Urgence médicale'}</b>
        <p>{sent ? 'Démonstration : en service réel, votre position et votre identifiant partent au cockpit, ou par SMS sans internet.' : 'Maintenez le bouton 1,5 seconde. Votre position est envoyée à ONERO_CARE.'}</p>
        {sent && <button className="lnk" onClick={() => { setSent(false); setP(0) }}>Annuler l'alerte</button>}
      </div>
    </div>
  )
}

function Membre() {
  const [bal, setBal] = useState(42500)
  const [rows, setRows] = useState([
    ['02/12', 'Courses · La Souveraine', 'Crédit 2 %', -8500],
    ['01/12', 'Course Taxi Gab+ Akanda → Libreville', 'Portefeuille', -1500],
    ['29/11', 'Éco-bonus GreenBox (6 kg plastique)', 'Bonus', 600],
    ['28/11', 'Recharge', 'Airtel Money', 20000],
    ['25/11', 'Prime GESCO habitation', 'Portefeuille', -2500],
  ])
  const [modal, setModal] = useState(null)
  const onDone = (a) => { setBal((b) => b + a); setRows((r) => [['Aujourd’hui', 'Recharge', 'Mobile Money', a], ...r]) }
  return (
    <>
      <div className="dgrid">
        <Panel className="span2 pn-card" d={0}>
          <GessCard interactive />
          <div className="pc-info">
            <span className="badge ok">Carte active</span>
            <p>Identifiant <b>ONR-AKD-26-8F92A1</b></p>
            <p>Hub <b>Akanda</b> · valable jusqu'au <b>02/12/2027</b></p>
            <div className="acts">
              <Btn sm onClick={() => setModal('recharge')}>Recharger</Btn>
              <Btn sm ghost onClick={() => setModal('qr')}>Payer avec mon QR</Btn>
            </div>
          </div>
        </Panel>
        <Kpi label="Solde disponible" value={bal} unit="FCFA" sub="Portefeuille Onero_Bank" accent d={80} />
        <Kpi label="Épargne bloquée" value={15000} unit="FCFA" sub="Garantie du crédit" d={140} />
        <Panel title="Crédit d'équipement à 2 %" className="span2" d={200}>
          <Meter label="Utilisé" value={38000} max={100000} />
          <p className="muted">Disponible : <b>{fcfa(62000)}</b>. À dépenser uniquement chez les prestataires agréés, par scan du QR code.</p>
        </Panel>
        <Panel title="Assurance GESCO" d={260}>
          <ul className="ls">
            <li><span>Multirisque habitation</span><span className="badge ok">Active</span></li>
            <li><span>Santé et prévoyance</span><span className="badge">À souscrire</span></li>
          </ul>
          <p className="muted">Prochaine prime : 2 500 FCFA le 25/12</p>
        </Panel>
        <Panel title="ONERO_CARE" d={320}><SosButton /></Panel>
        <Panel title="Historique" className="span2 full" d={380}><Tx rows={rows} /></Panel>
      </div>
      <Modal open={modal === 'recharge'} onClose={() => setModal(null)} title="Recharger mon portefeuille"><Recharge onClose={() => setModal(null)} onDone={onDone} /></Modal>
      <Modal open={modal === 'qr'} onClose={() => setModal(null)} title="Présentez ce QR code">
        <div className="bigqr"><QR seed={42} /></div>
        <p className="muted" style={{ textAlign: 'center' }}>Le prestataire le scanne, puis vous saisissez votre code PIN sur son terminal. Hors connexion, jusqu'à 5 000 FCFA.</p>
      </Modal>
    </>
  )
}

/* ======================= PRESTATAIRE ======================= */
function Scanner() {
  const [state, setState] = useState('idle')
  useEffect(() => {
    if (state !== 'scan') return
    const t = setTimeout(() => { setState('ok'); navigator.vibrate?.(80) }, RM ? 50 : 2200)
    return () => clearTimeout(t)
  }, [state])
  return (
    <div className="scan">
      <div className={`scan-f ${state}`}>
        <i className="c1" /><i className="c2" /><i className="c3" /><i className="c4" />
        {state === 'scan' && <span className="laser" />}
        {state === 'ok' ? <div className="scan-ok">✓<small>Awa M. · ONR-AKD-26-8F92A1</small></div> : <div className="scan-q"><QR seed={42} /></div>}
      </div>
      {state === 'ok'
        ? <div><b>Paiement de 3 200 FCFA validé</b><p className="muted">Débité du crédit 2 % du membre, crédité sur votre portefeuille marchand.</p><button className="lnk" onClick={() => setState('idle')}>Nouveau scan</button></div>
        : <div><b>Encaisser par QR code</b><p className="muted">Scannez la carte GESS du membre, saisissez le montant, il valide avec son code.</p><Btn sm onClick={() => setState('scan')}>{state === 'scan' ? 'Lecture…' : 'Scanner une carte'}</Btn></div>}
    </div>
  )
}
function Prestataire() {
  const [req, setReq] = useState(false)
  return (
    <div className="dgrid">
      <Kpi label="Portefeuille marchand" value={186400} unit="FCFA" sub="Reversement automatique ce soir" accent d={0} />
      <Kpi label="Encaissé aujourd'hui" value={24700} unit="FCFA" sub="9 paiements QR" d={60} />
      <Panel title="Reversement" className="span2" d={120}>
        <p className="muted">Vers Airtel Money 077 •• •• 12</p>
        {req ? <p className="badge ok" style={{ marginTop: 10 }}>Demande envoyée au cockpit</p> : <Btn sm ghost onClick={() => setReq(true)}>Demander maintenant</Btn>}
      </Panel>
      <Panel className="full" d={180}><Scanner /></Panel>
      <Panel title="Derniers encaissements" className="span2 full" d={240}>
        <Tx rows={[['14:32', 'Awa M. · panier vivrier', 'Crédit 2 %', 3200], ['13:05', 'Paul E. · riz 5 kg', 'Portefeuille', 4500], ['11:48', 'Mireille O. · huile, sucre', 'Hors ligne', 2800], ['10:12', 'Reversement 01/12', 'Airtel Money', -158000]]} />
      </Panel>
    </div>
  )
}

/* ======================= AGENT TERRAIN ======================= */
function Pointage() {
  const [st, setSt] = useState('idle')
  const [time, setTime] = useState('')
  useEffect(() => {
    if (st !== 'check') return
    const t = setTimeout(() => { setSt('ok'); setTime(new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })) }, RM ? 50 : 2400)
    return () => clearTimeout(t)
  }, [st])
  return (
    <div className="ptg">
      <div className={`radar ${st}`}><i /><i /><i /><span>{st === 'ok' ? '✓' : <Icon id="pin" size={26} />}</span></div>
      <div>
        {st === 'idle' && <><b>Prendre son service</b><p className="muted">Vérification de votre position dans le périmètre du hub, puis selfie horodaté.</p><Btn sm onClick={() => setSt('check')}>Pointer ma prise de service</Btn></>}
        {st === 'check' && <><b>Vérification GPS…</b><p className="muted">Contrôle du périmètre Akanda et détection des fausses positions.</p></>}
        {st === 'ok' && <><b>Service pris à {time}</b><p className="muted">Hub Akanda · position validée (précision 8 m)</p><span className="badge ok">En service</span></>}
      </div>
    </div>
  )
}
function Agent() {
  const [queue, setQueue] = useState(3)
  const [sync, setSync] = useState(false)
  const doSync = () => { setSync(true); setTimeout(() => { setQueue(0); setSync(false) }, RM ? 50 : 1800) }
  return (
    <div className="dgrid">
      <Panel className="span2" d={0}><Pointage /></Panel>
      <Kpi label="Foyers enrôlés aujourd'hui" value={7} sub="Objectif : 10" accent d={60} />
      <Panel title="Hors ligne" d={120}>
        <p className="muted">{queue ? `${queue} enrôlements en attente de synchronisation` : 'Tout est synchronisé'}</p>
        {queue > 0 && <button className={`syncb ${sync ? 'on' : ''}`} onClick={doSync} disabled={sync}><span>↻</span>{sync ? 'Synchronisation…' : 'Synchroniser'}</button>}
      </Panel>
      <Panel title="Tournée GreenBox" className="span2 full" d={180}>
        <div className="bars">
          {[['Plastique', 42], ['Aluminium', 11], ['Verre', 18], ['Organique', 64]].map(([t, kg]) => (
            <div className="bar-r" key={t}><span>{t}</span><div><i style={{ '--w': (kg / 64) * 100 + '%' }} /></div><b>{kg} kg</b></div>
          ))}
        </div>
        <p className="muted">12 bacs scannés sur 15 · Akanda nord</p>
      </Panel>
    </div>
  )
}

/* ======================= ADMINISTRATION ======================= */
function Admin() {
  const [kyc, setKyc] = useState([['Paul Ella', 'Owendo', 'CNI'], ['Mireille Ondo', 'Ntoum', 'Passeport'], ['Serge Nguema', 'Libreville', 'Récépissé NIP']])
  const per = [['LBV', 1240], ['AKD', 860], ['OWE', 610], ['NTM', 390], ['KCB', 180]]
  return (
    <div className="dgrid">
      <Kpi label="Cotisations encaissées" value={49350000} unit="FCFA" sub="Airtel + Moov, ce mois" accent d={0} />
      <Kpi label="Membres actifs" value={3290} sub="5 hubs" d={60} />
      <Kpi label="Encours crédit 2 %" value={41800000} unit="FCFA" d={120} />
      <Kpi label="GreenBox collecté" value={12} unit="t" sub="ce mois" d={180} />
      <Panel title="Membres actifs par hub" className="span2" d={240}>
        <div className="bars">
          {per.map(([c, n]) => (
            <div className="bar-r" key={c}><span>{HUBS.find((h) => h.c === c)?.n}</span><div><i style={{ '--w': (n / 1240) * 100 + '%' }} /></div><b>{n.toLocaleString('fr-FR')}</b></div>
          ))}
        </div>
      </Panel>
      <Panel title="Alertes ONERO_CARE" className="span2" d={300}>
        <ul className="ls">
          <li><span><span className="blink" />P1 · ONR-OWE-26-3C81D0 · Owendo</span><span className="badge red">En cours</span></li>
          <li><span>P3 · ONR-LBV-26-A0927F · Libreville</span><span className="badge">Orientée</span></li>
        </ul>
      </Panel>
      <Panel title={`Vérifications KYC en attente (${kyc.length})`} className="span2 full" d={360}>
        {kyc.length === 0 ? <p className="muted">Aucune vérification en attente.</p> : (
          <ul className="ls">
            {kyc.map(([n, h, doc]) => (
              <li key={n} className="kyc"><span><b>{n}</b> · {h} · {doc}</span>
                <span className="acts2"><button className="lnk" onClick={() => setKyc((k) => k.filter((x) => x[0] !== n))}>Refuser</button><Btn sm onClick={() => setKyc((k) => k.filter((x) => x[0] !== n))}>Valider</Btn></span>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </div>
  )
}

/* ======================= PAGE ======================= */
const BOARDS = { membre: Membre, prestataire: Prestataire, agent: Agent, admin: Admin }

export default function Espace() {
  const { session, setSession } = useNav()
  const ref = useReveal([session])
  const r = ROLES.find((x) => x.k === session)
  const Board = r && BOARDS[r.k]
  return (
    <section ref={ref} className="esp">
      {!r ? (
        <div className="band" style={{ paddingTop: 'clamp(110px,12vw,150px)' }}><div className="wrap"><Login onLogin={setSession} /></div></div>
      ) : (
        <div className="band" style={{ paddingTop: 'clamp(110px,12vw,150px)' }} key={r.k}>
          <div className="wrap">
            <div className="dh">
              <div>
                <div className="kick" data-r="">{r.n}</div>
                <Split as="h2" text={r.hi} />
              </div>
              <div className="dh-r" data-r="">
                <span className="who"><span className="av">{r.who.split(' ').map((w) => w[0]).join('').slice(0, 2)}</span>{r.who}</span>
                <button className="back" onClick={() => setSession(null)}>Se déconnecter</button>
              </div>
            </div>
            <p className="note demo">Données d'exemple : l'espace sera relié à la plateforme Onero (API, SingPay, cockpit).</p>
            <Board />
          </div>
        </div>
      )}
    </section>
  )
}
