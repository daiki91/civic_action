import { Link } from '../router'
import { Icon } from '../components/Icon'
import { CtaBand, KeyPoints, PageHero, Photo } from '../components/ui'
import { useMeta } from '../components/useMeta'
import { IMPACT, INTRO, MISSION, ORG, VALUES, VISION } from '../data/site'

const VALUE_TEXT: Record<string, string> = {
  'Engagement citoyen': 'Agir concrètement pour sa communauté et participer à la vie démocratique.',
  Inclusion: 'Ne laisser personne de côté : jeunes, femmes et communautés.',
  'Innovation collaborative': 'Construire des solutions ensemble, avec les communautés et les partenaires.',
  Respect: 'Écouter chaque voix et respecter la diversité des opinions et des parcours.',
  Bienveillance: 'Accompagner chacun avec attention, à son rythme.',
}
const VALUE_ICON = ['civic', 'users', 'spark', 'dialogue', 'heart'] as const

export default function QuiSommesNous() {
  useMeta('Qui sommes-nous ?', 'Histoire, vision, mission et valeurs de Civic’Action Sénégal, association citoyenne créée en 2022 à Ziguinchor.')
  return (
    <>
      <PageHero eyebrow="L’association" title="Qui sommes-nous ?" intro={ORG.positioning} />

      <section className="section">
        <div className="container split">
          <div>
            <div className="eyebrow">Notre histoire</div>
            <h2>Une association née de l’engagement des <span className="hl">jeunes</span></h2>
            {INTRO.map((p) => (
              <p key={p} className="lead">{p}</p>
            ))}
            <KeyPoints
              items={[
                <><strong>Création :</strong> {ORG.founded}</>,
                <><strong>Statut :</strong> {ORG.status.toLowerCase()}</>,
                <><strong>Siège :</strong> {ORG.address}</>,
              ]}
            />
          </div>
          <Photo tone="navy" note="Photo de l’équipe à ajouter" />
        </div>
      </section>

      <section className="section soft">
        <div className="container grid grid-2">
          <div className="statement vision">
            <h3>Notre vision</h3>
            <p>{VISION}</p>
          </div>
          <div className="statement mission">
            <h3>Notre mission</h3>
            <p>
              Nous organisons des activités de débat, d’engagement citoyen, de leadership et de sensibilisation à la
              participation démocratique. {MISSION}
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head center">
            <div className="eyebrow">Nos valeurs</div>
            <h2>Ce qui nous <span className="hl">guide</span></h2>
            <p>{IMPACT}</p>
          </div>
          <div className="grid grid-3">
            {VALUES.map((v, i) => (
              <div key={v} className="card">
                <span className={`icon-chip ${i % 2 ? 'tone-green' : 'tone-blue'}`}><Icon name={VALUE_ICON[i]} /></span>
                <h3>{v}</h3>
                <p>{VALUE_TEXT[v]}</p>
              </div>
            ))}
            <div className="card" style={{ background: 'var(--bg-soft)' }}>
              <span className="icon-chip tone-grad"><Icon name="target" /></span>
              <h3>Notre approche</h3>
              <p>Former, accompagner et mobiliser les citoyens autour d’actions concrètes et mesurables.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">L’équipe</div>
            <h2>Les visages de Civic’Action</h2>
            <p>Cette section présentera les membres du bureau et de l’équipe, après validation des informations par l’association.</p>
          </div>
          <Link to="/domaines" className="btn btn-primary">Découvrir nos domaines d’intervention <Icon name="arrow" /></Link>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
