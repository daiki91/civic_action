/**
 * Projets, actualités et galerie.
 *
 * ⚠ Les éléments marqués `exemple: true` sont des CONTENUS D’EXEMPLE destinés à montrer la mise en page.
 * Ils s’affichent avec une étiquette « Exemple » et doivent être remplacés par les vrais contenus
 * de l’association avant la mise en ligne (ou supprimés).
 *
 * Images : déposez les photos dans /public/photos/ et indiquez le chemin, ex. '/photos/atelier.jpg'.
 * Sans image, un visuel aux couleurs de l’association s’affiche.
 */
import type { DomainId } from './site'

export type Projet = {
  slug: string
  title: string
  summary: string
  context: string
  objectives: string[]
  publics: string
  zones: string
  activities: string[]
  partners: string
  period: string
  results: string
  domain: DomainId
  image?: string
  exemple?: boolean
}

export const PROJETS: Projet[] = [
  {
    slug: 'civic-numerique',
    title: 'Programme Civic-Numérique',
    summary:
      'Le numérique comme levier de citoyenneté, d’inclusion et de transformation des communautés.',
    context:
      'Face aux défis de la transformation numérique, l’association renforce les compétences des citoyens pour un usage responsable, éthique et sécurisé du numérique.',
    objectives: [
      'Renforcer les compétences numériques des jeunes, des femmes et des communautés',
      'Promouvoir un usage responsable et sécurisé du numérique',
      'Lutter contre la désinformation',
    ],
    publics: 'Jeunes, étudiants, femmes et communautés',
    zones: 'À préciser',
    activities: [
      'Alphabétisation numérique',
      'Maîtrise des outils numériques',
      'Protection des données et cybersécurité',
      'Lutte contre la désinformation',
      'Gestion de l’identité numérique',
      'Initiation à l’intelligence artificielle',
    ],
    partners: 'À préciser',
    period: 'À préciser',
    results: 'À compléter',
    domain: 'numerique',
  },
  {
    slug: 'exemple-debats-citoyens',
    title: 'Cycle de débats citoyens (exemple)',
    summary: 'Fiche d’exemple : un cycle de débats pour encourager la participation démocratique des jeunes.',
    context: 'Texte d’exemple à remplacer par le contexte réel du projet.',
    objectives: ['Objectif 1 à préciser', 'Objectif 2 à préciser'],
    publics: 'Jeunes et étudiants',
    zones: 'Ziguinchor',
    activities: ['Débats publics', 'Ateliers de leadership'],
    partners: 'À préciser',
    period: 'À préciser',
    results: 'À compléter',
    domain: 'civique',
    exemple: true,
  },
  {
    slug: 'exemple-incubation',
    title: 'Accompagnement de jeunes porteurs de projets (exemple)',
    summary: 'Fiche d’exemple : mentorat et incubation de projets à impact portés par des jeunes.',
    context: 'Texte d’exemple à remplacer par le contexte réel du projet.',
    objectives: ['Objectif 1 à préciser', 'Objectif 2 à préciser'],
    publics: 'Jeunes porteurs de projets',
    zones: 'À préciser',
    activities: ['Formations pratiques', 'Mentorat', 'Incubation'],
    partners: 'À préciser',
    period: 'À préciser',
    results: 'À compléter',
    domain: 'entrepreneuriat',
    exemple: true,
  },
]

export type Article = {
  slug: string
  title: string
  date: string // AAAA-MM-JJ
  domain: DomainId
  summary: string
  body: string[]
  image?: string
  exemple?: boolean
}

export const ACTUALITES: Article[] = [
  {
    slug: 'exemple-atelier-cybersecurite',
    title: 'Atelier : se protéger en ligne (exemple)',
    date: '2026-11-20',
    domain: 'numerique',
    summary: 'Article d’exemple : compte rendu d’un atelier de sensibilisation à la protection des données.',
    body: [
      'Ceci est un article d’exemple. Il montre la mise en page d’une actualité : titre, date, catégorie, image de couverture et texte.',
      'Remplacez-le par un vrai compte rendu d’activité dans le fichier src/data/contenus.ts.',
    ],
    exemple: true,
  },
  {
    slug: 'exemple-journee-environnement',
    title: 'Journée de sensibilisation à l’environnement (exemple)',
    date: '2026-10-05',
    domain: 'ecologie',
    summary: 'Article d’exemple : une journée d’action communautaire autour des gestes écoresponsables.',
    body: ['Ceci est un article d’exemple, à remplacer par un contenu réel.'],
    exemple: true,
  },
  {
    slug: 'exemple-debat-jeunesse',
    title: 'Débat : la place des jeunes dans la vie publique (exemple)',
    date: '2026-09-14',
    domain: 'civique',
    summary: 'Article d’exemple : retour sur un débat citoyen consacré à l’engagement des jeunes.',
    body: ['Ceci est un article d’exemple, à remplacer par un contenu réel.'],
    exemple: true,
  },
]

export type Photo = {
  src?: string
  caption: string
  date?: string
  domain: DomainId
  exemple?: boolean
}

export const GALERIE: Photo[] = [
  { caption: 'Photo à ajouter — atelier numérique', domain: 'numerique', exemple: true },
  { caption: 'Photo à ajouter — débat citoyen', domain: 'civique', exemple: true },
  { caption: 'Photo à ajouter — action environnementale', domain: 'ecologie', exemple: true },
  { caption: 'Photo à ajouter — rencontre communautaire', domain: 'cohesion', exemple: true },
  { caption: 'Photo à ajouter — session de mentorat', domain: 'entrepreneuriat', exemple: true },
  { caption: 'Photo à ajouter — équipe de l’association', domain: 'civique', exemple: true },
]

export const formatDate = (iso: string) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
