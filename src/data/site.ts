/**
 * Contenu institutionnel du site.
 * Source : cahier des charges et One Pager de Civic’Action Sénégal.
 * Modifiez ce fichier pour mettre à jour les textes, sans toucher au code des pages.
 */
import type { IconName } from '../components/Icon'

export const ORG = {
  name: 'Civic’Action Sénégal',
  tagline: 'Le numérique au service de la citoyenneté',
  positioning:
    'Le numérique au service de la citoyenneté, de l’inclusion et de la transformation des communautés.',
  status: 'Association citoyenne à but non lucratif',
  founded: '03 juin 2022',
  address: 'Boulevard Alpha, Ziguinchor, Sénégal',
  email: 'civicactionsenegal@gmail.com',
  phones: ['+221 77 664 89 35', '+221 76 423 31 04', '+221 78 267 32 25', '+221 75 633 03 14'],
}

/** Réseaux sociaux : renseignez l’adresse de chaque compte. Les champs vides sont masqués. */
export const SOCIALS: { name: string; icon: IconName; url: string }[] = [
  { name: 'Facebook', icon: 'facebook', url: '' },
  { name: 'LinkedIn', icon: 'linkedin', url: '' },
  { name: 'Instagram', icon: 'instagram', url: '' },
  { name: 'YouTube', icon: 'youtube', url: '' },
]

export const NAV = [
  { to: '/', label: 'Accueil' },
  { to: '/qui-sommes-nous', label: 'Qui sommes-nous ?' },
  { to: '/domaines', label: 'Nos domaines' },
  { to: '/civic-numerique', label: 'Civic-Numérique' },
  { to: '/projets', label: 'Projets' },
  { to: '/actualites', label: 'Actualités' },
  { to: '/galerie', label: 'Galerie' },
  { to: '/contact', label: 'Contact' },
]

export const INTRO = [
  'Civic’Action Sénégal est une association citoyenne à but non lucratif créée le 03 juin 2022, convaincue que la jeunesse constitue un levier essentiel du développement durable. Elle œuvre pour renforcer la participation citoyenne, promouvoir l’inclusion numérique et encourager l’innovation sociale au sein des communautés sénégalaises.',
  'Face aux défis de la transformation numérique, l’association accompagne les jeunes, les femmes et les communautés dans l’acquisition des compétences nécessaires pour devenir des citoyens actifs, responsables et capables d’agir positivement sur leur environnement.',
]

export const VISION =
  'Construire un Sénégal où chaque citoyen, notamment chaque jeune, est pleinement acteur du développement de sa communauté grâce à l’engagement civique, aux compétences numériques et à l’innovation sociale.'

export const MISSION =
  'Former des citoyens engagés, renforcer l’inclusion et la citoyenneté numériques, et accompagner les jeunes dans l’innovation sociale et l’entrepreneuriat à impact.'

export const VALUES = [
  'Engagement citoyen',
  'Inclusion',
  'Innovation collaborative',
  'Respect',
  'Bienveillance',
]

export const IMPACT =
  'L’association vise un impact concret, mesurable et durable.'

export type DomainId = 'civique' | 'numerique' | 'entrepreneuriat' | 'cohesion' | 'ecologie'

export type Domain = {
  id: DomainId
  title: string
  short: string
  text: string
  points: string[]
  icon: IconName
  tone: 'blue' | 'green' | 'sky' | 'navy' | 'grad'
  photo: 'navy' | 'green' | 'sky' | ''
}

export const DOMAINS: Domain[] = [
  {
    id: 'civique',
    title: 'Éducation civique et leadership',
    short: 'Débats, engagement citoyen, leadership et participation démocratique.',
    text: 'Nous organisons des activités de débat, d’engagement citoyen, de leadership et de sensibilisation à la participation démocratique.',
    points: ['Débats citoyens', 'Engagement citoyen', 'Développement du leadership', 'Sensibilisation à la participation démocratique'],
    icon: 'civic',
    tone: 'blue',
    photo: 'navy',
  },
  {
    id: 'numerique',
    title: 'Citoyenneté numérique et inclusion digitale',
    short: 'Un usage responsable, éthique et sécurisé du numérique pour toutes et tous.',
    text: 'Dans un contexte de transformation numérique, Civic’Action Sénégal renforce les compétences des citoyens pour une utilisation responsable, éthique et sécurisée du numérique.',
    points: [
      'Alphabétisation numérique',
      'Maîtrise des outils',
      'Protection des données et cybersécurité',
      'Lutte contre la désinformation',
      'Gestion de l’identité numérique',
    ],
    icon: 'digital',
    tone: 'grad',
    photo: '',
  },
  {
    id: 'entrepreneuriat',
    title: 'Employabilité et entrepreneuriat',
    short: 'Formations pratiques, mentorat et incubation pour concrétiser les projets des jeunes.',
    text: 'Civic’Action Sénégal accompagne les jeunes dans la concrétisation de leurs projets.',
    points: [
      'Formations pratiques',
      'Mentorat',
      'Incubation',
      'Renforcement des compétences entrepreneuriales',
      'Accès aux réseaux professionnels',
    ],
    icon: 'briefcase',
    tone: 'navy',
    photo: 'sky',
  },
  {
    id: 'cohesion',
    title: 'Cohésion sociale et dialogue communautaire',
    short: 'Dialogue, médiation et initiatives communautaires pour la paix et le vivre-ensemble.',
    text: 'Civic’Action Sénégal favorise le dialogue, la médiation, l’inclusion et les initiatives communautaires pour renforcer la paix, la cohésion sociale et le vivre-ensemble.',
    points: ['Dialogue', 'Médiation', 'Inclusion', 'Initiatives communautaires'],
    icon: 'dialogue',
    tone: 'sky',
    photo: 'navy',
  },
  {
    id: 'ecologie',
    title: 'Transition écologique et développement durable',
    short: 'Citoyenneté écologique, projets verts et usages numériques responsables.',
    text: 'Civic’Action Sénégal sensibilise aux enjeux environnementaux et encourage la citoyenneté écologique.',
    points: [
      'Sensibilisation environnementale',
      'Comportements écoresponsables',
      'Projets communautaires verts',
      'Usages numériques responsables',
    ],
    icon: 'leaf',
    tone: 'green',
    photo: 'green',
  },
]

export const domainById = (id: DomainId) => DOMAINS.find((d) => d.id === id)!

/** Programme Civic-Numérique : six axes (cahier des charges, section 6). */
export const CIVIC_NUMERIQUE = {
  slogan: 'Le Numérique au service de la citoyenneté',
  intro:
    'Le programme Civic-Numérique met en avant le numérique comme levier de citoyenneté, d’inclusion et de transformation des communautés.',
  axes: [
    { label: 'Alphabétisation numérique', icon: 'book' },
    { label: 'Maîtrise des outils numériques', icon: 'tools' },
    { label: 'Protection des données et cybersécurité', icon: 'shield' },
    { label: 'Lutte contre la désinformation', icon: 'eye' },
    { label: 'Gestion de l’identité numérique', icon: 'idcard' },
    { label: 'Initiation à l’intelligence artificielle', icon: 'bot' },
  ] satisfies { label: string; icon: IconName }[],
}

export const ENGAGEMENT_TYPES = [
  {
    id: 'volontaire',
    label: 'Volontaire',
    text: 'Je m’engage sur une mission suivie, avec un rôle défini dans un projet.',
  },
  {
    id: 'benevole',
    label: 'Bénévole',
    text: 'Je donne de mon temps ponctuellement, selon mes disponibilités.',
  },
  {
    id: 'sympathisant',
    label: 'Sympathisant',
    text: 'Je soutiens l’association, je suis ses actions et je relaie ses messages.',
  },
] as const

/**
 * Envoi des formulaires.
 * Renseignez VITE_FORM_ENDPOINT (fichier .env) avec l’adresse d’un service de formulaires
 * (Formspree, Getform, Web3Forms ou votre propre serveur). Sans cette adresse, le site ouvre
 * la messagerie du visiteur avec le message prérempli à destination de ORG.email.
 */
export const FORM_ENDPOINT = (import.meta.env.VITE_FORM_ENDPOINT as string | undefined) ?? ''
