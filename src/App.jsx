import { useCallback, useEffect, useRef, useState } from 'react'
import { NavContext } from './NavContext'
import { VIEWS, NAMES } from './data/content'
import { RM } from './hooks/motion'
import Sprite from './components/Sprite'
import Loader from './components/Loader'
import Veil from './components/Veil'
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Home from './pages/Home'
import Ecosysteme from './pages/Ecosysteme'
import Carte from './pages/Carte'
import Hubs from './pages/Hubs'
import Adherer from './pages/Adherer'
import Espace from './pages/Espace'

const ALL = [...VIEWS, 'connexion']
const LABEL = { ...NAMES, connexion: 'Espace connecté' }
const PAGES = { accueil: Home, ecosysteme: Ecosysteme, carte: Carte, hubs: Hubs, adherer: Adherer, connexion: Espace }
const fromHash = () => { const h = window.location.hash.slice(1); return ALL.includes(h) ? h : 'accueil' }
const readSession = () => { try { return localStorage.getItem('onero-session') } catch { return null } }

export default function App() {
  const [view, setView] = useState(fromHash)
  const [veil, setVeil] = useState({ phase: '', label: '' })
  const [ready, setReady] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [pendingSvc, setPendingSvc] = useState(null)
  const [session, setSessionState] = useState(readSession)
  const viewRef = useRef(view)
  const busy = useRef(false)

  const setSession = useCallback((s) => {
    setSessionState(s)
    try { s ? localStorage.setItem('onero-session', s) : localStorage.removeItem('onero-session') } catch { /* stockage indisponible */ }
    window.scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' })
  }, [])

  const go = useCallback((v, opts = {}) => {
    if (!ALL.includes(v)) v = 'accueil'
    setMenuOpen(false)
    if (opts.svc != null) setPendingSvc(opts.svc)
    if (v === viewRef.current) { window.scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' }); return }
    if (busy.current) return
    const swap = () => {
      viewRef.current = v
      setView(v)
      window.scrollTo(0, 0)
      if (window.location.hash !== '#' + v) window.location.hash = v
    }
    if (RM) { swap(); return }
    busy.current = true
    setVeil({ phase: 'in', label: LABEL[v] })
    setTimeout(() => {
      swap()
      setVeil((s) => ({ ...s, phase: 'in out' }))
      setTimeout(() => { setVeil({ phase: '', label: '' }); busy.current = false }, 900)
    }, 1050)
  }, [])

  // boutons Précédent / Suivant du navigateur
  useEffect(() => {
    const on = () => { const h = fromHash(); if (h !== viewRef.current) go(h) }
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [go])

  useEffect(() => { document.title = view === 'accueil' ? 'Onero · Carte GESS' : `${LABEL[view]} · Onero` }, [view])
  useEffect(() => { document.body.classList.toggle('ready', ready) }, [ready])

  const Page = PAGES[view]
  const clearSvc = useCallback(() => setPendingSvc(null), [])

  return (
    <NavContext.Provider value={{ view, go, ready, busy, pendingSvc, clearSvc, session, setSession }}>
      <Sprite />
      <Loader onDone={() => setReady(true)} />
      <Veil {...veil} />
      <Cursor />
      <Nav menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main><Page key={view} /></main>
      <Footer />
    </NavContext.Provider>
  )
}
