import { Link } from '../router'
import { Icon } from '../components/Icon'
import { CtaBand, ExampleTag, PageHero, Photo } from '../components/ui'
import { useMeta } from '../components/useMeta'
import { CIVIC_NUMERIQUE } from '../data/site'
import { ACTUALITES, formatDate } from '../data/contenus'

const AXE_TEXT = [
  'Apprendre les bases pour utiliser le numérique en autonomie.',
  'Utiliser efficacement les outils utiles au quotidien, aux études et au travail.',
  'Protéger ses données personnelles et adopter les bons réflexes de sécurité.',
  'Vérifier l’information et repérer les fausses nouvelles.',
  'Construire et maîtriser sa présence et son identité en ligne.',
  'Comprendre l’intelligence artificielle, ses usages et ses limites.',
]

export default function CivicNumerique() {
  useMeta('Programme Civic-Numérique', 'Civic-Numérique : le numérique au service de la citoyenneté. Six axes pour un usage responsable du numérique.')
  const news = ACTUALITES.filter((a) => a.domain === 'numerique')

  return (
    <>
      <PageHero
        eyebrow="Programme de l’association"
        title="Civic-Numérique"
        intro={`« ${CIVIC_NUMERIQUE.slogan} ». ${CIVIC_NUMERIQUE.intro}`}
        crumbs={[{ to: '/projets', label: 'Projets et programmes' }]}
      />

      <section className="section">
        <div className="container split">
          <div>
            <div className="eyebrow">Le programme</div>
            <h2>Former des citoyens numériques responsables</h2>
            <p className="lead">
              Civic-Numérique est un programme de Civic’Action Sénégal. Il s’adresse aux jeunes, aux femmes et aux
              communautés, et vise à faire du numérique un outil de participation citoyenne et d’inclusion.
            </p>
            <dl className="facts">
              <div><dt>Publics</dt><dd>Jeunes, femmes, communautés</dd></div>
              <div><dt>Domaine</dt><dd>Citoyenneté numérique</dd></div>
            </dl>
          </div>
          <Photo note="Photo d’un atelier Civic-Numérique à ajouter" />
        </div>
      </section>

      <section className="section soft">
        <div className="container">
          <div className="section-head center">
            <div className="eyebrow">Six axes</div>
            <h2>Les axes du programme</h2>
          </div>
          <div className="grid grid-3">
            {CIVIC_NUMERIQUE.axes.map((a, i) => (
              <div key={a.label} className="card">
                <span className={`icon-chip ${['tone-blue', 'tone-green', 'tone-navy'][i % 3]}`}><Icon name={a.icon} /></span>
                <h3>{a.label}</h3>
                <p>{AXE_TEXT[i]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Actualités du programme</div>
            <h2>Activités et formations</h2>
          </div>
          {news.length === 0 ? (
            <p>Les prochaines activités du programme seront publiées ici.</p>
          ) : (
            <div className="grid grid-3">
              {news.map((a) => (
                <Link key={a.slug} to={`/actualites/${a.slug}`} className="card post-card">
                  <Photo src={a.image} />
                  <div className="post-body">
                    <div className="meta">
                      <span>{formatDate(a.date)}</span>
                      <ExampleTag show={a.exemple} />
                    </div>
                    <h3>{a.title}</h3>
                    <p>{a.summary}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  )
}
