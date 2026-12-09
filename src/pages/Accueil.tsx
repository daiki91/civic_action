import { Link } from '../router'
import { Icon, type IconName } from '../components/Icon'
import { CtaBand, ExampleTag, KeyPoints, Photo, SectionTop } from '../components/ui'
import { useMeta } from '../components/useMeta'
import { CIVIC_NUMERIQUE, DOMAINS, INTRO, MISSION, ORG, VALUES, VISION, domainById } from '../data/site'
import { ACTUALITES, PROJETS, formatDate } from '../data/contenus'

/** Chiffres clés : uniquement des faits établis (cahier des charges / One Pager). */
const STATS: { value: string; label: string; icon: IconName; tone: string }[] = [
  { value: '2022', label: 'année de création de l’association', icon: 'calendar', tone: 'blue' },
  { value: '5', label: 'domaines d’intervention', icon: 'target', tone: 'green' },
  { value: '6', label: 'axes du programme Civic-Numérique', icon: 'digital', tone: 'sand' },
  { value: 'Ziguinchor', label: 'siège de l’association, Sénégal', icon: 'pin', tone: 'sky' },
]

export default function Accueil() {
  useMeta('', 'Civic’Action Sénégal : engagement civique, citoyenneté numérique, entrepreneuriat, cohésion sociale et transition écologique à Ziguinchor.')
  const news = [...ACTUALITES].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3)

  return (
    <>
      {/* Héro clair */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-text">
            <span className="badge">Association citoyenne · Ziguinchor</span>
            <h1>
              Le numérique au service de la <span className="hl">citoyenneté</span>
            </h1>
            <p className="hero-lead">
              Civic’Action Sénégal accompagne les jeunes, les femmes et les communautés pour devenir des citoyens
              actifs, responsables et capables d’agir positivement sur leur environnement.
            </p>
            <div className="btn-row">
              <Link to="/domaines" className="btn btn-primary">
                Découvrir nos actions <Icon name="arrow" />
              </Link>
              <Link to="/nous-rejoindre" className="btn btn-outline">
                Nous rejoindre
              </Link>
            </div>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="hero-frame">
              <img src="/logo/CivicAction-symbole-blanc.svg" alt="" />
            </div>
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
                <strong>Civic-Numérique</strong>
                notre programme phare
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Chiffres clés (chevauchent le héro) */}
      <section className="stats-wrap" aria-label="Chiffres clés">
        <div className="container stats">
          {STATS.map((s) => (
            <div key={s.label} className={`stat stat-${s.tone}`}>
              <span className="stat-icon"><Icon name={s.icon} /></span>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Présentation */}
      <section className="section">
        <div className="container split">
          <div>
            <SectionTop eyebrow="Qui sommes-nous ?" title={<>Une association citoyenne portée par la <span className="hl">jeunesse</span></>} />
            <p className="lead">{INTRO[0]}</p>
            <KeyPoints
              items={[
                <><strong>Créée le {ORG.founded}</strong>, association à but non lucratif basée à Ziguinchor.</>,
                <><strong>Nos publics :</strong> les jeunes, les femmes et les communautés.</>,
                <><strong>Nos valeurs :</strong> {VALUES.join(', ').toLowerCase()}.</>,
              ]}
            />
            <Link to="/qui-sommes-nous" className="text-link">
              En savoir plus sur l’association <Icon name="arrow" />
            </Link>
          </div>
          <div className="statements">
            <div className="statement vision">
              <span className="statement-icon"><Icon name="eye" /></span>
              <h3>Notre vision</h3>
              <p>{VISION}</p>
            </div>
            <div className="statement mission">
              <span className="statement-icon"><Icon name="target" /></span>
              <h3>Notre mission</h3>
              <p>{MISSION}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Domaines : cartes horizontales sur fond teinté */}
      <section className="section tint-blue">
        <div className="container">
          <SectionTop
            eyebrow="Nos domaines d’intervention"
            title={<>Cinq domaines pour <span className="hl">agir</span></>}
            link={{ to: '/domaines', label: 'Voir tous les domaines' }}
          />
          <div className="h-cards">
            {DOMAINS.map((d) => (
              <Link key={d.id} to={`/domaines#${d.id}`} className="h-card">
                <span className={`h-card-visual tone-${d.tone}`}><Icon name={d.icon} /></span>
                <span className="h-card-body">
                  <h3>{d.title}</h3>
                  <p>{d.short}</p>
                  <span className="btn btn-primary btn-xs">En savoir plus</span>
                </span>
              </Link>
            ))}
            <Link to="/nous-rejoindre" className="h-card h-card-cta">
              <span className="h-card-visual tone-green"><Icon name="heart" /></span>
              <span className="h-card-body">
                <h3>Et vous ?</h3>
                <p>Mettez vos compétences au service de votre communauté.</p>
                <span className="btn btn-green btn-xs">Nous rejoindre</span>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Programme Civic-Numérique */}
      <section className="section">
        <div className="container">
          <div className="program-band">
            <div>
              <span className="badge light">Programme phare</span>
              <h2>Civic-Numérique</h2>
              <p>« {CIVIC_NUMERIQUE.slogan} ». {CIVIC_NUMERIQUE.intro}</p>
              <Link to="/civic-numerique" className="btn btn-light">
                Découvrir le programme <Icon name="arrow" />
              </Link>
            </div>
            <ul className="axes">
              {CIVIC_NUMERIQUE.axes.map((a) => (
                <li key={a.label}>
                  <span className="axe-icon"><Icon name={a.icon} /></span>
                  {a.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Actualités */}
      <section className="section tint-soft">
        <div className="container">
          <SectionTop
            eyebrow="Actualités et activités"
            title={<>Les dernières <span className="hl">nouvelles</span></>}
            link={{ to: '/actualites', label: 'Voir toutes les actualités' }}
          />
          <div className="grid grid-3">
            {news.map((a) => {
              const d = domainById(a.domain)
              return (
                <Link key={a.slug} to={`/actualites/${a.slug}`} className="card post-card">
                  <Photo src={a.image} tone={d.photo} />
                  <div className="post-body">
                    <div className="meta-row">
                      <span className="tag">{d.title.split(' ')[0]}</span>
                      <ExampleTag show={a.exemple} />
                      <span className="date">{formatDate(a.date)}</span>
                    </div>
                    <h3>{a.title}</h3>
                    <p>{a.summary}</p>
                    <span className="read-more">Lire la suite <Icon name="arrow" /></span>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Projets */}
      <section className="section">
        <div className="container">
          <SectionTop
            eyebrow="Projets et programmes"
            title={<>Nos actions sur le <span className="hl">terrain</span></>}
            link={{ to: '/projets', label: 'Tous les projets' }}
          />
          <div className="grid grid-3">
            {PROJETS.slice(0, 3).map((p) => {
              const d = domainById(p.domain)
              return (
                <Link key={p.slug} to={`/projets/${p.slug}`} className="card post-card">
                  <Photo src={p.image} tone={d.photo} />
                  <div className="post-body">
                    <div className="meta-row">
                      <span className="tag">{d.title.split(' ')[0]}</span>
                      <ExampleTag show={p.exemple} />
                    </div>
                    <h3>{p.title}</h3>
                    <p>{p.summary}</p>
                    <span className="read-more">Voir la fiche <Icon name="arrow" /></span>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <CtaBand />

      {/* Coordonnées */}
      <section className="section tint-soft" aria-label="Coordonnées" style={{ paddingTop: 56, paddingBottom: 56 }}>
        <div className="container contact-strip">
          <div className="contact-item">
            <span className="icon-chip tone-blue"><Icon name="pin" /></span>
            <span><strong>Adresse</strong>{ORG.address}</span>
          </div>
          <div className="contact-item">
            <span className="icon-chip tone-green"><Icon name="mail" /></span>
            <span><strong>E-mail</strong><a href={`mailto:${ORG.email}`}>{ORG.email}</a></span>
          </div>
          <div className="contact-item">
            <span className="icon-chip tone-navy"><Icon name="phone" /></span>
            <span>
              <strong>Téléphone</strong>
              <a href={`tel:${ORG.phones[0].replace(/\s/g, '')}`}>{ORG.phones[0]}</a>
            </span>
          </div>
        </div>
      </section>
    </>
  )
}
