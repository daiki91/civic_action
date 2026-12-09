import type { ReactNode } from 'react'
import { Link } from '../router'
import { Icon } from './Icon'

export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  children,
}: {
  eyebrow?: string
  title: string
  intro?: string
  crumbs?: { to: string; label: string }[]
  children?: ReactNode
}) {
  return (
    <section className="page-hero">
      <div className="container">
        <nav className="breadcrumb" aria-label="Fil d’Ariane">
          <Link to="/">Accueil</Link>
          {crumbs?.map((c) => (
            <span key={c.to}>
              {' / '}
              <Link to={c.to}>{c.label}</Link>
            </span>
          ))}
          {' / '}
          <span aria-current="page">{title}</span>
        </nav>
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        <h1>{title}</h1>
        {intro && <p>{intro}</p>}
        {children}
      </div>
    </section>
  )
}

/** Photo de l’activité, ou visuel aux couleurs de l’association en attendant les photos. */
export function Photo({
  src,
  alt = '',
  tone = '',
  note,
  className = '',
}: {
  src?: string
  alt?: string
  tone?: '' | 'navy' | 'green' | 'sky'
  note?: string
  className?: string
}) {
  return (
    <div className={`photo ${tone} ${className}`} role={src ? undefined : 'presentation'}>
      {src && <img src={src} alt={alt} loading="lazy" />}
      {!src && note && <span className="photo-note">{note}</span>}
    </div>
  )
}

export function CtaBand() {
  return (
    <section className="section">
      <div className="container">
        <div className="cta-band">
          <div>
            <h2>Envie d’agir pour votre communauté ?</h2>
            <p>Volontaire, bénévole ou sympathisant : chaque engagement compte. Rejoignez Civic’Action Sénégal.</p>
          </div>
          <div className="btn-row">
            <Link to="/nous-rejoindre" className="btn btn-green">
              Nous rejoindre <Icon name="arrow" />
            </Link>
            <Link to="/contact" className="btn btn-ghost-light">
              Nous contacter
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export function ExampleTag({ show }: { show?: boolean }) {
  return show ? <span className="tag draft">Exemple</span> : null
}
