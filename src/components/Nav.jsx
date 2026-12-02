import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useNav } from '../NavContext'
import { Btn, Link, Symbol, Wordmark } from './Ui'
import { NAMES, CONTACT } from '../data/content'

const MAIN = ['accueil', 'ecosysteme', 'carte', 'hubs', 'adherer']

/** Barre de navigation + progression de lecture + menu plein écran (mobile). */
export default function Nav({ menuOpen, setMenuOpen }) {
  const { view, busy } = useNav()
  const [sc, setSc] = useState(false)
  const [hide, setHide] = useState(false)
  const prog = useRef(null), links = useRef(null), ind = useRef(null)

  useEffect(() => {
    let last = 0, tick = false
    const on = () => {
      const y = scrollY, H = document.documentElement.scrollHeight - innerHeight
      if (prog.current) prog.current.style.transform = `scaleX(${H > 0 ? y / H : 0})`
      setSc(y > 20)
      setHide(y > last && y > 300 && !busy.current)
      last = y; tick = false
    }
    const h = () => { if (!tick) { tick = true; requestAnimationFrame(on) } }
    addEventListener('scroll', h, { passive: true }); on()
    return () => removeEventListener('scroll', h)
  }, [busy])

  useEffect(() => { setHide(false) }, [view])

  // soulignement rouge qui glisse sous le lien actif
  useLayoutEffect(() => {
    const place = () => {
      const a = links.current?.querySelector('a.cur')
      if (!ind.current) return
      if (!a) { ind.current.style.width = '0px'; return }
      ind.current.style.left = a.offsetLeft + 14 + 'px'
      ind.current.style.width = a.offsetWidth - 28 + 'px'
    }
    place(); addEventListener('resize', place)
    return () => removeEventListener('resize', place)
  }, [view])

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    const esc = (e) => e.key === 'Escape' && setMenuOpen(false)
    addEventListener('keydown', esc)
    return () => removeEventListener('keydown', esc)
  }, [menuOpen, setMenuOpen])

  return (
    <>
      <div className="prog" ref={prog} />
      <header className={`nav ${sc ? 'sc' : ''} ${hide && !menuOpen ? 'hide' : ''}`}>
        <Link to="accueil" className="brand" aria-label="Onero, accueil">
          <Symbol width="34" height="38" />
          <Wordmark />
        </Link>
        <nav className="links" ref={links}>
          {MAIN.map((v) => <Link key={v} to={v} className={view === v ? 'cur' : ''}>{NAMES[v]}</Link>)}
          <span className="ind" ref={ind} />
        </nav>
        <Btn to="adherer" sm>Activer ma carte</Btn>
        <button className="burg" aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><i /><i /></button>
      </header>
      <div id="menu" aria-label="Menu">
        {[...MAIN, 'connexion'].map((v, i) => (
          <Link key={v} to={v}><span style={{ transitionDelay: menuOpen ? `${0.25 + i * 0.07}s` : '0s' }}>{v === 'connexion' ? 'Espace connecté' : NAMES[v]}</span></Link>
        ))}
        <p>{CONTACT.phone} · {CONTACT.site}</p>
      </div>
    </>
  )
}
