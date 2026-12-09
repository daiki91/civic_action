# Site vitrine — Civic’Action Sénégal

Site React + TypeScript (Vite), conforme au cahier des charges (`../Cahier des charges Site Vitrine Civic'Action.docx`).

## Lancer le site

```bash
npm install        # une seule fois
npm run dev        # aperçu local : http://localhost:5173
npm run build      # version de production dans dist/
```

## Pages

| URL | Page |
| --- | --- |
| `/` | Accueil |
| `/qui-sommes-nous` | Qui sommes-nous ? |
| `/domaines` | Nos domaines d’intervention (ancres `#civique`, `#numerique`, `#entrepreneuriat`, `#cohesion`, `#ecologie`) |
| `/civic-numerique` | Programme Civic-Numérique |
| `/projets` et `/projets/<fiche>` | Projets et programmes |
| `/actualites` et `/actualites/<article>` | Actualités et activités |
| `/nous-rejoindre` | Formulaire d’engagement (volontaire, bénévole, sympathisant) |
| `/galerie` | Galerie |
| `/contact` | Coordonnées, formulaire, carte |
| `/confidentialite` | Politique de confidentialité |

## Modifier les contenus (sans toucher aux pages)

- **Textes institutionnels, domaines, axes, coordonnées, réseaux sociaux** : `src/data/site.ts`
- **Projets, actualités, galerie** : `src/data/contenus.ts`
- **Photos** : déposez-les dans `public/photos/` puis indiquez le chemin (`image: '/photos/atelier.jpg'`).

⚠ Les projets, actualités et photos marqués `exemple: true` sont des **contenus d’exemple** (étiquette jaune « Exemple »). Remplacez-les avant la mise en ligne.

## Formulaires

Par défaut, l’envoi ouvre la messagerie du visiteur avec le message prérempli vers `civicactionsenegal@gmail.com`.
Pour un envoi direct (recommandé), créez un compte sur un service de formulaires (Formspree, Web3Forms, Getform…),
puis copiez `.env.example` en `.env` et indiquez l’adresse fournie :

```
VITE_FORM_ENDPOINT=https://formspree.io/f/xxxxxxx
```

Protection anti-robots : champ piège invisible. Ajoutez la protection du service choisi (reCAPTCHA, Turnstile) si nécessaire.

## Charte graphique

Couleurs et règles : section 9 du cahier des charges, variables CSS en tête de `src/index.css`.
Logos : `public/logo/` (SVG). Police : Roboto (Google Fonts).

## Mise en ligne

Le site utilise des URL lisibles : l’hébergeur doit renvoyer `index.html` pour toutes les routes.
- **Netlify** : le fichier `public/_redirects` est déjà fourni.
- **Vercel** : le fichier `vercel.json` est déjà fourni.
- **Apache** : le fichier `public/.htaccess` est déjà fourni.

## Reste à faire (rappel du cahier des charges)

- Photos authentiques des activités (avec autorisations).
- Liens des réseaux sociaux (`SOCIALS` dans `src/data/site.ts`).
- Vrais projets, actualités et membres de l’équipe.
- Compléter les éléments entre crochets de la politique de confidentialité.
- **CMS** : le cahier des charges demande que l’équipe publie sans coder. Prochaine étape : brancher un CMS
  (ex. Decap CMS, Sanity ou Strapi) sur les fichiers de `src/data/`.
"# civic_action" 
