import { useNav } from '../NavContext'
import wmDark from '../assets/wm-dark.png'
import wmLight from '../assets/wm-light.png'

/** Icône au trait depuis le sprite. */
export function Icon({ id, size = 26, stroke = 1.7, style }) {
  return (
    <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth={stroke}
      strokeLinecap="round" strokeLinejoin="round" style={style} aria-hidden="true">
      <use href={`#i-${id}`} />
    </svg>
  )
}

/** Logo symbole (demi-disques) depuis le sprite. */
export function Symbol(props) {
  return <svg viewBox="-6 -6 522 584" aria-hidden="true" {...props}><use href="#sym" /></svg>
}

/** Mot-symbole nëro : version noire et blanche, la bonne s'affiche selon le thème. */
export function Wordmark({ forceLight = false, className = '' }) {
  if (forceLight) return <img src={wmLight} alt="nëro" className={className} />
  return (
    <>
      <img className={`wm-d ${className}`} src={wmDark} alt="nëro" />
      <img className={`wm-l ${className}`} src={wmLight} alt="nëro" />
    </>
  )
}
export { wmDark, wmLight }

/** Lien interne : déclenche la transition de page au lieu d'un saut. */
export function Link({ to, svc, children, ...rest }) {
  const { go } = useNav()
  return (
    <a href={`#${to}`} onClick={(e) => { e.preventDefault(); go(to, { svc }) }} {...rest}>
      {children}
    </a>
  )
}

/** Bouton pilule avec texte qui roule au survol + pastille flèche. */
export function Btn({ to, children, ghost, sm, className = '', type, onClick, style, ...rest }) {
  const txt = Array.isArray(children) ? children.join('') : children
  const cls = `btn mag ${ghost ? 'gh' : ''} ${sm ? 'sm' : ''} ${className}`
  const inner = (
    <>
      <span className="t"><span data-t={txt}>{txt}</span></span>
      <span className="ar"><Icon id="arrow" size={16} stroke={2} /></span>
    </>
  )
  if (to) return <Link to={to} className={cls} style={style} {...rest}>{inner}</Link>
  return <button type={type || 'button'} className={cls} onClick={onClick} style={style} {...rest}>{inner}</button>
}

/** Titre découpé mot par mot (chaque mot monte depuis un masque). */
export function Split({ as: Tag = 'h2', text, delay, ...rest }) {
  const words = text.split(' ')
  return (
    <Tag data-split="" style={delay ? { '--d': delay } : undefined} {...rest}>
      {words.map((w, i) => (
        <span key={i}>
          <span className="w"><span style={{ '--i': i }}>{w}</span></span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  )
}

export function Kick({ children, ...rest }) {
  return <div className="kick" data-r="" {...rest}>{children}</div>
}
