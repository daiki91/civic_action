/**
 * Petit routeur sans dépendance (History API).
 * URLs lisibles : /qui-sommes-nous, /actualites/mon-article…
 * En production, l’hébergeur doit renvoyer index.html pour toutes les routes
 * (voir README).
 */
import { useSyncExternalStore } from 'react'

const NAV_EVENT = 'civic:navigate'

function subscribe(cb: () => void) {
  window.addEventListener('popstate', cb)
  window.addEventListener(NAV_EVENT, cb)
  return () => {
    window.removeEventListener('popstate', cb)
    window.removeEventListener(NAV_EVENT, cb)
  }
}

const getPath = () => window.location.pathname.replace(/\/index\.html$/, '').replace(/\/+$/, '') || '/'

export function usePath() {
  return useSyncExternalStore(subscribe, getPath, () => '/')
}

export function navigate(to: string) {
  const [path, hash] = to.split('#')
  if (to !== window.location.pathname + window.location.hash) {
    window.history.pushState({}, '', to)
    window.dispatchEvent(new Event(NAV_EVENT))
  }
  requestAnimationFrame(() => {
    if (hash) {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' })
    } else if (path) {
      window.scrollTo({ top: 0 })
    }
  })
}
