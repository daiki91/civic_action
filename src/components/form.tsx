import type { ReactNode } from 'react'
import { ORG } from '../data/site'
import { Icon } from './Icon'

export function Field({
  id,
  label,
  required,
  hint,
  error,
  full,
  children,
}: {
  id: string
  label: string
  required?: boolean
  hint?: string
  error?: string
  full?: boolean
  children: ReactNode
}) {
  return (
    <div className={`field${full ? ' full' : ''}`}>
      <label htmlFor={id}>
        {label} {required && <span className="req" aria-hidden="true">*</span>}
      </label>
      {hint && <p className="hint" id={`${id}-hint`}>{hint}</p>}
      {children}
      {error && (
        <p className="error" id={`${id}-err`} role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export function FormResult({ status, onReset }: { status: 'sent' | 'mail' | 'error'; onReset: () => void }) {
  if (status === 'error')
    return (
      <div className="notice error-box" role="alert">
        <Icon name="alert" />
        <div>
          <h3>L’envoi n’a pas abouti</h3>
          <p>
            Merci de réessayer dans quelques instants ou d’écrire directement à{' '}
            <a href={`mailto:${ORG.email}`}>{ORG.email}</a>.
          </p>
        </div>
      </div>
    )
  return (
    <div className={`notice ${status === 'sent' ? 'success' : 'info'}`} role="status">
      <Icon name={status === 'sent' ? 'checkCircle' : 'mail'} />
      <div>
        <h3>{status === 'sent' ? 'Merci, votre message a bien été envoyé !' : 'Votre messagerie va s’ouvrir'}</h3>
        <p>
          {status === 'sent'
            ? 'L’équipe de Civic’Action Sénégal vous répondra dans les meilleurs délais.'
            : `Votre message est prérempli : il vous suffit de l’envoyer à ${ORG.email}. Si rien ne s’ouvre, écrivez-nous directement à cette adresse.`}
        </p>
        <p style={{ marginTop: 12 }}>
          <button type="button" className="btn btn-outline" onClick={onReset}>
            Envoyer un autre message
          </button>
        </p>
      </div>
    </div>
  )
}
