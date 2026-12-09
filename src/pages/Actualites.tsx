import { useState } from 'react'
import { Link } from '../router'
import { Icon } from '../components/Icon'
import { CtaBand, ExampleTag, PageHero, Photo } from '../components/ui'
import { useMeta } from '../components/useMeta'
import { DOMAINS, domainById, type DomainId } from '../data/site'
import { ACTUALITES, formatDate } from '../data/contenus'
import Introuvable from './Introuvable'

export function Actualites() {
  useMeta('Actualités et activités', 'Les dernières actualités et activités de Civic’Action Sénégal.')
  const [filter, setFilter] = useState<DomainId | 'tous'>('tous')
  const list = [...ACTUALITES]
    .sort((a, b) => b.date.localeCompare(a.date))
    .filter((a) => filter === 'tous' || a.domain === filter)

  return (
    <>
      <PageHero eyebrow="Le journal de l’association" title="Actualités et activités" intro="Ateliers, débats, formations et actions de terrain : suivez la vie de l’association." />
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
          {list.length === 0 ? (
            <p>Aucune actualité publiée dans ce domaine pour le moment.</p>
          ) : (
            <div className="grid grid-3">
              {list.map((a) => {
                const d = domainById(a.domain)
                return (
                  <Link key={a.slug} to={`/actualites/${a.slug}`} className="card post-card">
                    <Photo src={a.image} tone={d.photo} />
                    <div className="post-body">
                      <div className="meta">
                        <span><Icon name="calendar" className="inline-icon" /> {formatDate(a.date)}</span>
                        <ExampleTag show={a.exemple} />
                      </div>
                      <h3>{a.title}</h3>
                      <p>{a.summary}</p>
                      <span className="tag" style={{ alignSelf: 'flex-start', marginTop: 'auto' }}>{d.title}</span>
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

export function ArticleDetail({ slug }: { slug: string }) {
  const a = ACTUALITES.find((x) => x.slug === slug)
  const [copied, setCopied] = useState(false)
  useMeta(a?.title ?? 'Article introuvable', a?.summary)
  if (!a) return <Introuvable />
  const d = domainById(a.domain)
  const url = typeof window !== 'undefined' ? window.location.href : ''

  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: a.title, url })
      } catch {
        /* partage annulé */
      }
      return
    }
    await navigator.clipboard?.writeText(url)
    setCopied(true)
  }

  return (
    <>
      <PageHero eyebrow={d.title} title={a.title} crumbs={[{ to: '/actualites', label: 'Actualités' }]}>
        <div className="meta" style={{ color: '#c9d6e3' }}>
          <span><Icon name="calendar" className="inline-icon" /> {formatDate(a.date)}</span>
          <ExampleTag show={a.exemple} />
        </div>
      </PageHero>
      <section className="section">
        <div className="container prose">
          <Photo src={a.image} tone={d.photo} />
          <p className="lead" style={{ marginTop: 32 }}><strong>{a.summary}</strong></p>
          {a.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <div className="btn-row" style={{ marginTop: 32 }}>
            <button type="button" className="btn btn-outline" onClick={share}>
              <Icon name="share" /> {copied ? 'Lien copié' : 'Partager'}
            </button>
            <a
              className="btn btn-outline"
              href={`https://wa.me/?text=${encodeURIComponent(a.title + ' ' + url)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="whatsapp" /> WhatsApp
            </a>
            <a
              className="btn btn-outline"
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="facebook" /> Facebook
            </a>
          </div>
          <p style={{ marginTop: 40 }}>
            <Link to="/actualites">← Toutes les actualités</Link>
          </p>
        </div>
      </section>
    </>
  )
}
