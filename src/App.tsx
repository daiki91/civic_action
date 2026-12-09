import { Layout } from './components/Layout'
import { usePath } from './navigation'
import Accueil from './pages/Accueil'
import QuiSommesNous from './pages/QuiSommesNous'
import Domaines from './pages/Domaines'
import CivicNumerique from './pages/CivicNumerique'
import { Projets, ProjetDetail } from './pages/Projets'
import { Actualites, ArticleDetail } from './pages/Actualites'
import NousRejoindre from './pages/NousRejoindre'
import Galerie from './pages/Galerie'
import Contact from './pages/Contact'
import Confidentialite from './pages/Confidentialite'
import Introuvable from './pages/Introuvable'

function resolve(path: string) {
  const [, first, slug] = path.split('/')
  switch (`/${first ?? ''}`) {
    case '/':
      return <Accueil />
    case '/qui-sommes-nous':
      return <QuiSommesNous />
    case '/domaines':
      return <Domaines />
    case '/civic-numerique':
      return <CivicNumerique />
    case '/projets':
      return slug ? <ProjetDetail slug={slug} /> : <Projets />
    case '/actualites':
      return slug ? <ArticleDetail slug={slug} /> : <Actualites />
    case '/nous-rejoindre':
      return <NousRejoindre />
    case '/galerie':
      return <Galerie />
    case '/contact':
      return <Contact />
    case '/confidentialite':
      return <Confidentialite />
    default:
      return <Introuvable />
  }
}

export default function App() {
  const path = usePath()
  return <Layout>{resolve(path)}</Layout>
}
