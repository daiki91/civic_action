import { useState } from 'react'
import { CtaBand, ExampleTag, PageHero, Photo } from '../components/ui'
import { useMeta } from '../components/useMeta'
import { DOMAINS, domainById, type DomainId } from '../data/site'
import { GALERIE, formatDate } from '../data/contenus'

export default function Galerie() {
  useMeta('Galerie', 'Photos et vidéos des activités de Civic’Action Sénégal.')
  const [filter, setFilter] = useState<DomainId | 'tous'>('tous')
  const list = GALERIE.filter((p) => filter === 'tous' || p.domain === filter)

  return (
    <>
      <PageHero eyebrow="En images" title="Galerie" intro="Photos et vidéos des activités de l’association." />
      <section className="section">
        <div className="container">
          <div className="filters" role="group" aria-label="Filtrer par domaine">
            <button type="button" className="filter" aria-pressed={filter === 'tous'} onClick={() => setFilter('tous')}>Toutes</button>
            {DOMAINS.map((d) => (
              <button key={d.id} type="button" className="filter" aria-pressed={filter === d.id} onClick={() => setFilter(d.id)}>
                {d.title}
              </button>
            ))}
          </div>
          <div className="gallery">
            {list.map((p, i) => {
              const d = domainById(p.domain)
              return (
                <figure key={i}>
                  <Photo src={p.src} alt={p.caption} tone={d.photo} />
                  <figcaption>
                    {p.caption} <ExampleTag show={p.exemple} />
                    <span>{d.title}{p.date ? ` · ${formatDate(p.date)}` : ''}</span>
                  </figcaption>
                </figure>
              )
            })}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
