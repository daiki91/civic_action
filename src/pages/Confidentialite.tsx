import { PageHero } from '../components/ui'
import { useMeta } from '../components/useMeta'
import { ORG } from '../data/site'

/**
 * ⚠ Modèle à faire valider par l’association avant la mise en ligne
 * (durées de conservation, personnes habilitées, hébergeur).
 */
export default function Confidentialite() {
  useMeta('Politique de confidentialité', 'Comment Civic’Action Sénégal collecte et protège vos données personnelles.')
  return (
    <>
      <PageHero title="Politique de confidentialité" intro="Comment nous collectons, utilisons et protégeons vos données personnelles." />
      <section className="section">
        <div className="container prose">
          <div className="notice info" style={{ marginBottom: 32 }}>
            <div>
              <p>
                <strong>Document à valider :</strong> les éléments entre crochets sont à compléter par l’association
                avant la mise en ligne.
              </p>
            </div>
          </div>

          <h2>Responsable du traitement</h2>
          <p>
            {ORG.name}, {ORG.status.toLowerCase()}, {ORG.address}. Contact : <a href={`mailto:${ORG.email}`}>{ORG.email}</a>.
          </p>

          <h2>Cadre légal</h2>
          <p>
            Le traitement des données respecte la législation sénégalaise applicable, notamment la loi n° 2008-12 du
            25 janvier 2008 relative à la protection des données à caractère personnel.
          </p>

          <h2>Données collectées et finalités</h2>
          <ul>
            <li>
              <strong>Formulaire « Nous rejoindre » :</strong> identité, coordonnées, zone, type d’engagement, domaines
              d’intérêt, compétences, motivation et disponibilités — pour étudier votre candidature et vous recontacter.
            </li>
            <li>
              <strong>Formulaire de contact :</strong> nom, adresse e-mail, téléphone (facultatif), objet et message —
              pour répondre à votre demande.
            </li>
          </ul>
          <p>Nous ne collectons que les informations utiles à ces finalités. Vos données ne sont ni vendues ni cédées.</p>

          <h2>Personnes habilitées</h2>
          <p>
            Seuls les membres de l’association désignés à cet effet [préciser les fonctions, ex. : coordination,
            secrétariat] peuvent consulter les messages et candidatures reçus.
          </p>

          <h2>Durée de conservation</h2>
          <p>
            Les candidatures sont conservées [durée à définir, ex. : 2 ans] et les messages de contact [durée à définir,
            ex. : 1 an], puis supprimés ou archivés de manière anonyme.
          </p>

          <h2>Sécurité</h2>
          <p>
            Le site est servi en HTTPS, les formulaires sont protégés contre les envois abusifs et l’accès aux données
            reçues est limité aux personnes habilitées.
          </p>

          <h2>Vos droits</h2>
          <p>
            Vous pouvez demander l’accès à vos données, leur rectification ou leur suppression, et vous opposer à leur
            traitement, en écrivant à <a href={`mailto:${ORG.email}`}>{ORG.email}</a>. Vous pouvez également saisir la
            Commission de protection des données personnelles (CDP) du Sénégal.
          </p>

          <h2>Hébergement</h2>
          <p>Le site est hébergé par [nom et adresse de l’hébergeur à compléter].</p>
        </div>
      </section>
    </>
  )
}
