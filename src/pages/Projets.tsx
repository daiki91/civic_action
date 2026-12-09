import { useState } from 'react'
import { Link } from '../router'
import { Icon } from '../components/Icon'
import { CtaBand, ExampleTag, PageHero, Photo } from '../components/ui'
import { useMeta } from '../components/useMeta'
import { DOMAINS, domainById, type DomainId } from '../data/site'
import { PROJETS } from '../data/contenus'
import Introuvable from './Introuvable'

export function Projets() {
  useMeta('Nos projets et programmes', 'Les projets et programmes menés par Civic’Action Sénégal.')
  const [filter, setFilter] = useState<DomainId | 'tous'>('tous')
  const list = PROJETS.filter((p) => filter === 'tous' || p.domain === filter)

  return (
    <>
      <PageHero
        eyebrow="Sur le terrain"
        title="Nos projets et programmes"
        intro="Contexte, objectifs, publics, zones d’intervention et résultats : découvrez les actions de l’association."
      />
      <section className="section">
        <div className="container">
          <div className="filters" role="group" aria-label="Filtrer par domaine">
            <button type="button" className="filter" aria-pressed={filter === 'tous'} onClick={() => setFilter('tous')}>Tous</button>
            {DOMAINS.map((d) => (
              <button key={d.id} type="button" className="filter" aria-pressed={filter === d.id} onClick={() => setFilter(d.id)}>
                {d.title}
              </button>
            ))}
          </div>
          {list.length === 0 ? (
            <p>Aucun projet publié pour ce domaine pour le moment.</p>
          ) : (
            <div className="grid grid-3">
              {list.map((p) => {
                const d = domainById(p.domain)
                return (
                  <Link key={p.slug} to={`/projets/${p.slug}`} className="card post-card">
                    <Photo src={p.image} tone={d.photo} />
                    <div className="post-body">
                      <div className="meta">
                        <span className="tag">{d.title}</span>
                        <ExampleTag show={p.exemple} />
                      </div>
                      <h3>{p.title}</h3>
                      <p>{p.summary}</p>
                      <span className="more">Voir la fiche <Icon name="arrow" /></span>
                    </div>
                  </Link>
                )
              })}
            </div>
          )}
        </div>
      </section>
      <CtaBand />
    </>
  )
}

export function ProjetDetail({ slug }: { slug: string }) {
  const p = PROJETS.find((x) => x.slug === slug)
  useMeta(p?.title ?? 'Projet introuvable', p?.summary)
  if (!p) return <Introuvable />
  const d = domainById(p.domain)

  return (
    <>
      <PageHero eyebrow={d.title} title={p.title} intro={p.summary} crumbs={[{ to: '/projets', label: 'Projets' }]} />
      <section className="section">
        <div className="container split" style={{ alignItems: 'start' }}>
          <div>
            <ExampleTag show={p.exemple} />
            <h2 style={{ marginTop: 12 }}>Contexte</h2>
            <p className="lead">{p.context}</p>
            <h2>Objectifs</h2>
            <ul className="checklist">
              {p.objectives.map((o) => (
                <li key={o}><Icon name="checkCircle" />{o}</li>
              ))}
            </ul>
            <h2 style={{ marginTop: 32 }}>Activités</h2>
            <ul className="checklist">
              {p.activities.map((a) => (
                <li key={a}><Icon name="check" />{a}</li>
              ))}
            </ul>
          </div>
          <div>
            <Photo src={p.image} tone={d.photo} note={p.image ? undefined : 'Photo du projet à ajouter'} />
            <dl className="facts">
              <div><dt>Publics</dt><dd>{p.publics}</dd></div>
              <div><dt>Zones d’intervention</dt><dd>{p.zones}</dd></div>
              <div><dt>Période</dt><dd>{p.period}</dd></div>
              <div><dt>Partenaires</dt><dd>{p.partners}</dd></div>
              <div style={{ gridColumn: '1 / -1' }}><dt>Résultats</dt><dd>{p.results}</dd></div>
            </dl>
            {p.slug === 'civic-numerique' && (
              <p style={{ marginTop: 20 }}>
                <Link to="/civic-numerique" className="btn btn-primary">Page du programme <Icon name="arrow" /></Link>
              </p>
            )}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
