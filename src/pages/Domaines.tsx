import { useEffect } from 'react'
import { Link } from '../router'
import { Icon } from '../components/Icon'
import { CtaBand, PageHero, Photo } from '../components/ui'
import { useMeta } from '../components/useMeta'
import { DOMAINS } from '../data/site'

export default function Domaines() {
  useMeta('Nos domaines d’intervention', 'Les cinq domaines d’intervention de Civic’Action Sénégal.')
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])

  return (
    <>
      <PageHero
        eyebrow="Ce que nous faisons"
        title="Nos domaines d’intervention"
        intro="Cinq domaines complémentaires pour former des citoyens engagés et renforcer les communautés sénégalaises."
      >
        <nav className="anchor-nav" aria-label="Domaines">
          {DOMAINS.map((d) => (
            <a key={d.id} href={`#${d.id}`}>{d.title}</a>
          ))}
        </nav>
      </PageHero>

      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container">
          {DOMAINS.map((d, i) => (
            <article key={d.id} id={d.id} className="domain-block">
              <Photo tone={d.photo} note="Photo d’activité à ajouter" />
              <div>
                <span className={`icon-chip tone-${d.tone}`}><Icon name={d.icon} /></span>
                <h2>
                  <span style={{ color: 'var(--text-soft)', fontWeight: 500 }}>0{i + 1}. </span>
                  {d.title}
                </h2>
                <p className="lead">{d.text}</p>
                <ul className="checklist">
                  {d.points.map((p) => (
                    <li key={p}><Icon name="checkCircle" />{p}</li>
                  ))}
                </ul>
                {d.id === 'numerique' && (
                  <p style={{ marginTop: 24 }}>
                    <Link to="/civic-numerique" className="btn btn-primary">
                      Voir le programme Civic-Numérique <Icon name="arrow" />
                    </Link>
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  )
}
