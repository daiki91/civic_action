import { useEffect } from 'react'
import { ORG } from '../data/site'

/** Titre de l’onglet et description pour le référencement. */
export function useMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${ORG.name}` : `${ORG.name} — ${ORG.tagline}`
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    }
  }, [title, description])
}
