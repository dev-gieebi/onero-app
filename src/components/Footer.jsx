import { Link, Symbol, Wordmark } from './Ui'
import { NAMES, CONTACT } from '../data/content'

export default function Footer() {
  return (
    <footer className="foot on-dark">
      <Symbol className="ghost" />
      <div className="wrap">
        <p className="big">Ensemble, et plus loin.</p>
        <div className="cols">
          <div><b>Naviguer</b>{['accueil', 'ecosysteme', 'carte', 'hubs', 'adherer'].map((v) => <Link key={v} to={v}>{NAMES[v]}</Link>)}</div>
          <div><b>Services</b><p>Onero_Bank</p><p>ONERO_CARE</p><p>GESCO</p><p>GreenBox</p><p>La Souveraine · Taxi Gab+</p></div>
          <div><b>Contact</b><p>{CONTACT.phone}</p><p>{CONTACT.address}, Gabon</p><a href={CONTACT.siteHref}>{CONTACT.site}</a></div>
          <div>
            <b>Espace connecté</b>
            <Link to="connexion" className="flog"><span className="fdot" />Se connecter</Link>
            <p>Membres, prestataires agréés, agents terrain et administration</p>
          </div>
        </div>
        <div className="end"><Wordmark forceLight /><span>© 2026 Onero · ONG Onero &amp; OGS SAS · Justice · Travail · Solidarité</span></div>
      </div>
    </footer>
  )
}
