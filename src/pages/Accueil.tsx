import { Link } from '../router'
import { Icon } from '../components/Icon'
import { CtaBand, ExampleTag, Photo } from '../components/ui'
import { useMeta } from '../components/useMeta'
import { CIVIC_NUMERIQUE, DOMAINS, INTRO, MISSION, ORG, VALUES, VISION, domainById } from '../data/site'
import { ACTUALITES, PROJETS, formatDate } from '../data/contenus'

export default function Accueil() {
  useMeta('', 'Civic’Action Sénégal : engagement civique, citoyenneté numérique, entrepreneuriat, cohésion sociale et transition écologique à Ziguinchor.')
  const news = [...ACTUALITES].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3)

  return (
    <>
      {/* Héro */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="eyebrow">Association citoyenne · Ziguinchor</div>
            <h1>
              Le numérique au service de la <span className="accent">citoyenneté</span>
            </h1>
            <p className="hero-lead">
              Civic’Action Sénégal accompagne les jeunes, les femmes et les communautés pour devenir des citoyens
              actifs, responsables et capables d’agir positivement sur leur environnement.
            </p>
            <div className="btn-row">
              <Link to="/domaines" className="btn btn-light">
                Découvrir nos actions <Icon name="arrow" />
              </Link>
              <Link to="/nous-rejoindre" className="btn btn-green">
                Nous rejoindre
              </Link>
              <Link to="/contact" className="btn btn-ghost-light">
                Nous contacter
              </Link>
            </div>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="halo" />
            <div className="halo two" />
            <img src="/logo/CivicAction-symbole-fond-sombre.svg" alt="" />
            <div className="hero-chip c1">
              <span className="dot tone-green"><Icon name="users" /></span>
              <span>
                <strong>Jeunesse engagée</strong>
                levier du développement durable
              </span>
            </div>
            <div className="hero-chip c2">
              <span className="dot tone-blue"><Icon name="digital" /></span>
              <span>
                <strong>Depuis 2022</strong>
                au service des communautés
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Présentation */}
      <section className="section">
        <div className="container split">
          <div>
            <div className="eyebrow">Qui sommes-nous ?</div>
            <h2>Une association citoyenne portée par la jeunesse</h2>
            <p className="lead">{INTRO[0]}</p>
            <div className="values" style={{ margin: '24px 0 28px' }}>
              {VALUES.map((v) => (
                <span key={v} className="value-pill">{v}</span>
              ))}
            </div>
            <Link to="/qui-sommes-nous" className="btn btn-outline">
              En savoir plus <Icon name="arrow" />
            </Link>
          </div>
          <div className="grid" style={{ gap: 18 }}>
            <div className="statement vision">
              <h3>Notre vision</h3>
              <p>{VISION}</p>
            </div>
            <div className="statement mission">
              <h3>Notre mission</h3>
              <p>{MISSION}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Domaines */}
      <section className="section soft">
        <div className="container">
          <div className="section-head center">
            <div className="eyebrow">Nos domaines d’intervention</div>
            <h2>Cinq domaines pour agir</h2>
            <p>De l’éducation civique à la transition écologique, nos actions répondent aux besoins concrets des communautés.</p>
          </div>
          <div className="grid grid-3">
            {DOMAINS.map((d) => (
              <Link key={d.id} to={`/domaines#${d.id}`} className="card">
                <span className={`icon-chip tone-${d.tone}`}><Icon name={d.icon} /></span>
                <h3>{d.title}</h3>
                <p>{d.short}</p>
                <span className="more">Découvrir <Icon name="arrow" /></span>
              </Link>
            ))}
            <Link to="/nous-rejoindre" className="card" style={{ background: 'var(--navy)', borderColor: 'var(--navy)' }}>
              <span className="icon-chip tone-green"><Icon name="heart" /></span>
              <h3 style={{ color: '#fff' }}>Et vous ?</h3>
              <p style={{ color: '#c9d6e3' }}>Mettez vos compétences au service de votre communauté.</p>
              <span className="more" style={{ color: 'var(--sky-light)' }}>Nous rejoindre <Icon name="arrow" /></span>
            </Link>
          </div>
        </div>
      </section>

      {/* Programme Civic-Numérique */}
      <section className="section">
        <div className="container">
          <div className="program-band">
            <div>
              <div className="eyebrow">Programme phare</div>
              <h2>Civic-Numérique</h2>
              <p>« {CIVIC_NUMERIQUE.slogan} ». {CIVIC_NUMERIQUE.intro}</p>
              <Link to="/civic-numerique" className="btn btn-light">
                Découvrir le programme <Icon name="arrow" />
              </Link>
            </div>
            <ul className="axes">
              {CIVIC_NUMERIQUE.axes.map((a, i) => (
                <li key={a.label}>
                  <span className="num">{i + 1}</span>
                  {a.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Projets */}
      <section className="section soft">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Projets et programmes</div>
            <h2>Nos actions sur le terrain</h2>
          </div>
          <div className="grid grid-3">
            {PROJETS.slice(0, 3).map((p) => {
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
                  </div>
                </Link>
              )
            })}
          </div>
          <div style={{ marginTop: 32 }}>
            <Link to="/projets" className="btn btn-outline">Tous les projets <Icon name="arrow" /></Link>
          </div>
        </div>
      </section>

      {/* Actualités */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Actualités et activités</div>
            <h2>Les dernières nouvelles</h2>
          </div>
          <div className="grid grid-3">
            {news.map((a) => {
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
                  </div>
                </Link>
              )
            })}
          </div>
          <div style={{ marginTop: 32 }}>
            <Link to="/actualites" className="btn btn-outline">Toutes les actualités <Icon name="arrow" /></Link>
          </div>
        </div>
      </section>

      <CtaBand />

      <section className="section soft" aria-label="Coordonnées">
        <div className="container grid grid-3">
          <div className="card">
            <span className="icon-chip tone-blue"><Icon name="pin" /></span>
            <h3>Adresse</h3>
            <p>{ORG.address}</p>
          </div>
          <div className="card">
            <span className="icon-chip tone-green"><Icon name="mail" /></span>
            <h3>E-mail</h3>
            <p><a href={`mailto:${ORG.email}`}>{ORG.email}</a></p>
          </div>
          <div className="card">
            <span className="icon-chip tone-navy"><Icon name="phone" /></span>
            <h3>Téléphone</h3>
            <p>
              {ORG.phones.slice(0, 2).map((p) => (
                <a key={p} href={`tel:${p.replace(/\s/g, '')}`} style={{ display: 'block' }}>{p}</a>
              ))}
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
