import { useEffect, useState, type ReactNode } from 'react'
import { Link } from '../router'
import { usePath } from '../navigation'
import { NAV, ORG, SOCIALS, DOMAINS } from '../data/site'
import { Icon } from './Icon'

const YEAR = new Date().getFullYear()

function Header() {
  const path = usePath()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const isActive = (to: string) => (to === '/' ? path === '/' : path.startsWith(to))
  const close = () => setOpen(false)

  return (
    <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
      {/* Niveau 1 : logo, coordonnées, boutons */}
      <div className="topbar">
        <div className="container topbar-inner">
          <Link to="/" className="brand" onClick={close}>
            <img src="/logo/CivicAction-horizontal-couleur.svg" alt="Civic’Action Sénégal – accueil" width="220" height="60" />
          </Link>
          <div className="topbar-contact">
            <a href={`tel:${ORG.phones[0].replace(/\s/g, '')}`}>
              <Icon name="phone" /> {ORG.phones[0]}
            </a>
            <a href={`mailto:${ORG.email}`}>
              <Icon name="mail" /> {ORG.email}
            </a>
          </div>
          <div className="topbar-actions">
            <Link to="/contact" className="btn btn-outline btn-sm">Nous contacter</Link>
            <Link to="/nous-rejoindre" className="btn btn-green btn-sm">Nous rejoindre</Link>
          </div>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>

      {/* Niveau 2 : barre de navigation colorée */}
      <nav id="menu" className={`navbar${open ? ' open' : ''}`} aria-label="Navigation principale">
        <div className="container">
          <ul>
            {NAV.map((item) => (
              <li key={item.to}>
                <Link to={item.to} aria-current={isActive(item.to) ? 'page' : undefined} onClick={close}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mobile-only">
            <Link to="/nous-rejoindre" className="btn btn-green" onClick={close}>
              Nous rejoindre <Icon name="arrow" />
            </Link>
            <p>
              <a href={`mailto:${ORG.email}`}>{ORG.email}</a>
              <br />
              <a href={`tel:${ORG.phones[0].replace(/\s/g, '')}`}>{ORG.phones[0]}</a>
            </p>
          </div>
        </div>
      </nav>
    </header>
  )
}

function Footer() {
  const socials = SOCIALS.filter((s) => s.url)
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <img src="/logo/CivicAction-horizontal-fond-sombre.svg" alt="Civic’Action Sénégal" width="236" height="64" />
            <p>{ORG.positioning}</p>
            {socials.length > 0 && (
              <div className="socials">
                {socials.map((s) => (
                  <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name}>
                    <Icon name={s.icon} />
                  </a>
                ))}
              </div>
            )}
          </div>
          <div>
            <h2>L’association</h2>
            <ul>
              <li><Link to="/qui-sommes-nous">Qui sommes-nous ?</Link></li>
              <li><Link to="/civic-numerique">Programme Civic-Numérique</Link></li>
              <li><Link to="/projets">Projets et programmes</Link></li>
              <li><Link to="/actualites">Actualités</Link></li>
              <li><Link to="/galerie">Galerie</Link></li>
              <li><Link to="/nous-rejoindre">Nous rejoindre</Link></li>
            </ul>
          </div>
          <div>
            <h2>Nos domaines</h2>
            <ul>
              {DOMAINS.map((d) => (
                <li key={d.id}>
                  <Link to={`/domaines#${d.id}`}>{d.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Contact</h2>
            <ul>
              <li>{ORG.address}</li>
              <li><a href={`mailto:${ORG.email}`}>{ORG.email}</a></li>
              {ORG.phones.map((p) => (
                <li key={p}><a href={`tel:${p.replace(/\s/g, '')}`}>{p}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {YEAR} {ORG.name} — {ORG.status}</span>
          <Link to="/confidentialite">Politique de confidentialité</Link>
        </div>
      </div>
    </footer>
  )
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#contenu">Aller au contenu</a>
      <Header />
      <main id="contenu">{children}</main>
      <Footer />
    </>
  )
}
