import { FORM_ENDPOINT, ORG } from '../data/site'

export type Values = Record<string, string | string[] | boolean>
export type Errors = Record<string, string>

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())

/**
 * Envoi d’un formulaire.
 * - Si VITE_FORM_ENDPOINT est défini : envoi JSON vers ce service → 'sent'.
 * - Sinon : ouverture de la messagerie du visiteur avec le message prérempli → 'mail'.
 */
export async function submitForm(subject: string, labels: Record<string, string>, values: Values): Promise<'sent' | 'mail'> {
  const lines = Object.entries(labels)
    .map(([k, label]) => {
      const v = values[k]
      const text = Array.isArray(v) ? v.join(', ') : typeof v === 'boolean' ? (v ? 'Oui' : 'Non') : v
      return text ? `${label} : ${text}` : ''
    })
    .filter(Boolean)

  if (FORM_ENDPOINT) {
    const res = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ _subject: subject, ...values }),
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return 'sent'
  }
  const href = `mailto:${ORG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`
  window.location.href = href
  return 'mail'
}

/** Attributs d’accessibilité d’un champ (erreur + aide). */
export const aria = (id: string, errors: Errors, hint?: boolean) => ({
  id,
  name: id,
  'aria-invalid': errors[id] ? true : undefined,
  'aria-describedby': [hint ? `${id}-hint` : '', errors[id] ? `${id}-err` : ''].filter(Boolean).join(' ') || undefined,
})
