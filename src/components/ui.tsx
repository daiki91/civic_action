import type { ReactNode } from 'react'
import { Link } from '../router'
import { Icon } from './Icon'

/** Bandeau de titre des pages internes : clair et aéré. */
export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  children,
}: {
  eyebrow?: string
  title: ReactNode
  intro?: string
  crumbs?: { to: string; label: string }[]
  children?: ReactNode
}) {
  const plain = typeof title === 'string' ? title : undefined
  return (
    <section className="page-hero">
      <div className="container">
        <nav className="breadcrumb" aria-label="Fil d’Ariane">
          <Link to="/">Accueil</Link>
          {crumbs?.map((c) => (
            <span key={c.to}>
              <Icon name="arrow" className="crumb-sep" />
              <Link to={c.to}>{c.label}</Link>
            </span>
          ))}
          {plain && (
            <>
              <Icon name="arrow" className="crumb-sep" />
              <span aria-current="page">{plain}</span>
            </>
          )}
        </nav>
        {eyebrow && <span className="badge">{eyebrow}</span>}
        <h1>{title}</h1>
        {intro && <p className="page-intro">{intro}</p>}
        {children}
      </div>
    </section>
  )
}

/** En-tête de section : titre à gauche, lien « Voir tout » à droite. */
export function SectionTop({
  eyebrow,
  title,
  intro,
  link,
  center,
}: {
  eyebrow?: string
  title: ReactNode
  intro?: string
  link?: { to: string; label: string }
  center?: boolean
}) {
  return (
    <div className={`section-top${center ? ' center' : ''}`}>
      <div>
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        <h2>{title}</h2>
        {intro && <p className="section-intro">{intro}</p>}
      </div>
      {link && (
        <Link to={link.to} className="see-all">
          {link.label} <Icon name="arrow" />
        </Link>
      )}
    </div>
  )
}

/** Encadré « À retenir ». */
export function KeyPoints({ title = 'À retenir', items }: { title?: string; items: ReactNode[] }) {
  return (
    <aside className="keypoints">
      <p className="keypoints-title">
        <Icon name="spark" /> {title}
      </p>
      <ul>
        {items.map((it, i) => (
          <li key={i}>{it}</li>
        ))}
      </ul>
    </aside>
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
    <div className={`photo ${tone} ${className}`}>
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
          <div className="cta-text">
            <span className="badge light">Engagez-vous</span>
            <h2>Envie d’agir pour votre communauté ?</h2>
            <p>Volontaire, bénévole ou sympathisant : chaque engagement compte. Rejoignez Civic’Action Sénégal.</p>
            <div className="btn-row">
              <Link to="/nous-rejoindre" className="btn btn-light">
                Nous rejoindre <Icon name="arrow" />
              </Link>
              <Link to="/contact" className="btn btn-ghost-light">
                Nous contacter
              </Link>
            </div>
          </div>
          <div className="cta-art" aria-hidden="true">
            <span className="bubble b1" />
            <span className="bubble b2" />
            <span className="bubble b3" />
            <img src="/logo/CivicAction-symbole-blanc.svg" alt="" />
          </div>
        </div>
      </div>
    </section>
  )
}

export function ExampleTag({ show }: { show?: boolean }) {
  return show ? <span className="tag draft">Exemple</span> : null
}
