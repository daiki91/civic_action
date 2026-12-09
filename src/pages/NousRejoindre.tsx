import { useState, type FormEvent } from 'react'
import { Link } from '../router'
import { Icon } from '../components/Icon'
import { PageHero } from '../components/ui'
import { useMeta } from '../components/useMeta'
import { Field, FormResult } from '../components/form'
import { aria, isEmail, submitForm, type Errors } from '../components/formUtils'
import { DOMAINS, ENGAGEMENT_TYPES } from '../data/site'

const LABELS: Record<string, string> = {
  type: 'Type d’engagement',
  nom: 'Prénom et nom',
  email: 'Adresse e-mail',
  telephone: 'Téléphone',
  zone: 'Région et commune',
  domaines: 'Domaines d’intérêt',
  competences: 'Compétences et expériences',
  motivation: 'Motivation',
  disponibilites: 'Disponibilités',
  consentement: 'Consentement',
}

const empty = {
  type: '',
  nom: '',
  email: '',
  telephone: '',
  zone: '',
  domaines: [] as string[],
  competences: '',
  motivation: '',
  disponibilites: '',
  consentement: false,
  site: '', // champ piège anti-robots
}

export default function NousRejoindre() {
  useMeta('Nous rejoindre', 'Devenez volontaire, bénévole ou sympathisant de Civic’Action Sénégal.')
  const [v, setV] = useState(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'mail' | 'error'>('idle')

  const set = (k: keyof typeof empty, val: (typeof empty)[keyof typeof empty]) => setV((s) => ({ ...s, [k]: val }))
  const toggleDomain = (title: string) =>
    set('domaines', v.domaines.includes(title) ? v.domaines.filter((d) => d !== title) : [...v.domaines, title])

  const validate = () => {
    const e: Errors = {}
    if (!v.type) e.type = 'Choisissez un type d’engagement.'
    if (!v.nom.trim()) e.nom = 'Indiquez votre prénom et votre nom.'
    if (!isEmail(v.email)) e.email = 'Indiquez une adresse e-mail valide.'
    if (v.motivation.trim().length < 20) e.motivation = 'Présentez votre motivation en quelques phrases (20 caractères minimum).'
    if (!v.consentement) e.consentement = 'Votre accord est nécessaire pour traiter votre candidature.'
    return e
  }

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault()
    if (v.site) return // robot
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) {
      document.getElementById(Object.keys(e)[0] === 'type' ? 'type-volontaire' : Object.keys(e)[0])?.focus()
      return
    }
    setStatus('sending')
    try {
      const typeLabel = ENGAGEMENT_TYPES.find((t) => t.id === v.type)?.label ?? v.type
      const res = await submitForm(`Candidature ${typeLabel} — ${v.nom}`, LABELS, { ...v, type: typeLabel })
      setStatus(res)
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <PageHero
        eyebrow="S’engager"
        title="Nous rejoindre"
        intro="Volontaire, bénévole ou sympathisant : mettez votre énergie et vos compétences au service de votre communauté."
      />
      <section className="section soft">
        <div className="container">
          <div className="grid grid-3" style={{ marginBottom: 48 }}>
            {ENGAGEMENT_TYPES.map((t, i) => (
              <div key={t.id} className="card">
                <span className={`icon-chip ${['tone-blue', 'tone-green', 'tone-navy'][i]}`}>
                  <Icon name={(['target', 'heart', 'users'] as const)[i]} />
                </span>
                <h3>{t.label}</h3>
                <p>{t.text}</p>
              </div>
            ))}
          </div>

          <div className="form-card" style={{ maxWidth: 880, marginInline: 'auto' }}>
            <h2>Formulaire d’engagement</h2>
            <p style={{ color: 'var(--text-soft)' }}>
              Les champs marqués <span className="req">*</span> sont obligatoires.
            </p>

            {status === 'sent' || status === 'mail' || status === 'error' ? (
              <FormResult status={status} onReset={() => { setV(empty); setStatus('idle') }} />
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <fieldset className="field full" style={{ marginBottom: 24 }} aria-describedby={errors.type ? 'type-err' : undefined}>
                  <legend>Type d’engagement <span className="req" aria-hidden="true">*</span></legend>
                  <div className="choice-cards">
                    {ENGAGEMENT_TYPES.map((t) => (
                      <label key={t.id} className="choice-card">
                        <input
                          type="radio"
                          name="type"
                          id={`type-${t.id}`}
                          value={t.id}
                          checked={v.type === t.id}
                          onChange={() => set('type', t.id)}
                        />
                        <span>
                          <strong>{t.label}</strong>
                          <small>{t.text}</small>
                        </span>
                      </label>
                    ))}
                  </div>
                  {errors.type && <p className="error" id="type-err" role="alert">{errors.type}</p>}
                </fieldset>

                <div className="form-grid">
                  <Field id="nom" label="Prénom et nom" required error={errors.nom}>
                    <input type="text" autoComplete="name" value={v.nom} onChange={(e) => set('nom', e.target.value)} {...aria('nom', errors)} />
                  </Field>
                  <Field id="email" label="Adresse e-mail" required error={errors.email}>
                    <input type="email" autoComplete="email" value={v.email} onChange={(e) => set('email', e.target.value)} {...aria('email', errors)} />
                  </Field>
                  <Field id="telephone" label="Téléphone" hint="Facultatif">
                    <input type="tel" autoComplete="tel" value={v.telephone} onChange={(e) => set('telephone', e.target.value)} {...aria('telephone', errors, true)} />
                  </Field>
                  <Field id="zone" label="Région et commune" hint="Zone de résidence ou de disponibilité">
                    <input type="text" value={v.zone} onChange={(e) => set('zone', e.target.value)} {...aria('zone', errors, true)} />
                  </Field>

                  <fieldset className="field full">
                    <legend>Domaines d’intérêt</legend>
                    <div className="checks">
                      {DOMAINS.map((d) => (
                        <label key={d.id} className="check">
                          <input type="checkbox" checked={v.domaines.includes(d.title)} onChange={() => toggleDomain(d.title)} />
                          {d.title}
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <Field id="competences" label="Compétences et expériences" full>
                    <textarea value={v.competences} onChange={(e) => set('competences', e.target.value)} {...aria('competences', errors)} />
                  </Field>
                  <Field id="motivation" label="Motivation" required full error={errors.motivation}>
                    <textarea value={v.motivation} onChange={(e) => set('motivation', e.target.value)} {...aria('motivation', errors)} />
                  </Field>
                  <Field id="disponibilites" label="Disponibilités" hint="Jours, périodes ou volume horaire" full>
                    <input type="text" value={v.disponibilites} onChange={(e) => set('disponibilites', e.target.value)} {...aria('disponibilites', errors, true)} />
                  </Field>

                  <div className="field full">
                    <label className="check" style={{ fontWeight: 400 }}>
                      <input
                        type="checkbox"
                        id="consentement"
                        checked={v.consentement}
                        onChange={(e) => set('consentement', e.target.checked)}
                        aria-invalid={errors.consentement ? true : undefined}
                        aria-describedby={errors.consentement ? 'consentement-err' : undefined}
                      />
                      <span>
                        J’accepte que Civic’Action Sénégal traite mes données pour étudier ma candidature, conformément à la{' '}
                        <Link to="/confidentialite">politique de confidentialité</Link>. <span className="req">*</span>
                      </span>
                    </label>
                    {errors.consentement && <p className="error" id="consentement-err" role="alert">{errors.consentement}</p>}
                  </div>

                  <div className="hp" aria-hidden="true">
                    <label htmlFor="site">Ne pas remplir</label>
                    <input id="site" type="text" tabIndex={-1} autoComplete="off" value={v.site} onChange={(e) => set('site', e.target.value)} />
                  </div>
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn btn-green" disabled={status === 'sending'}>
                    {status === 'sending' ? 'Envoi en cours…' : 'Envoyer ma candidature'} <Icon name="arrow" />
                  </button>
                  <small>Nous vous répondrons par e-mail.</small>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
