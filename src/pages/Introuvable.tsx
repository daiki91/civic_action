import { Link } from '../router'
import { useMeta } from '../components/useMeta'

export default function Introuvable() {
  useMeta('Page introuvable')
  return (
    <section className="section">
      <div className="container" style={{ textAlign: 'center', maxWidth: 640 }}>
        <img src="/logo/CivicAction-symbole-couleur.svg" alt="" width="140" style={{ margin: '0 auto 24px' }} />
        <h1>Page introuvable</h1>
        <p className="lead">La page que vous cherchez n’existe pas ou a été déplacée.</p>
        <div className="btn-row" style={{ justifyContent: 'center', marginTop: 24 }}>
          <Link to="/" className="btn btn-primary">Retour à l’accueil</Link>
          <Link to="/contact" className="btn btn-outline">Nous contacter</Link>
        </div>
      </div>
    </section>
  )
}
