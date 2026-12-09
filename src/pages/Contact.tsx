import { useState, type FormEvent } from 'react'
import { Link } from '../router'
import { Icon } from '../components/Icon'
import { PageHero } from '../components/ui'
import { useMeta } from '../components/useMeta'
import { Field, FormResult } from '../components/form'
import { aria, isEmail, submitForm, type Errors } from '../components/formUtils'
import { ORG, SOCIALS } from '../data/site'

const LABELS = { nom: 'Nom', email: 'Adresse e-mail', telephone: 'Téléphone', objet: 'Objet', message: 'Message' }
const empty = { nom: '', email: '', telephone: '', objet: '', message: '', consentement: false, site: '' }

export default function Contact() {
  useMeta('Contact', 'Contactez Civic’Action Sénégal : adresse, e-mail, téléphones et formulaire de contact.')
  const [v, setV] = useState(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'mail' | 'error'>('idle')
  const set = (k: keyof typeof empty, val: string | boolean) => setV((s) => ({ ...s, [k]: val }))
  const socials = SOCIALS.filter((s) => s.url)

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault()
    if (v.site) return
    const e: Errors = {}
    if (!v.nom.trim()) e.nom = 'Indiquez votre nom.'
    if (!isEmail(v.email)) e.email = 'Indiquez une adresse e-mail valide.'
    if (!v.objet.trim()) e.objet = 'Indiquez l’objet de votre message.'
    if (v.message.trim().length < 10) e.message = 'Votre message est trop court.'
    if (!v.consentement) e.consentement = 'Votre accord est nécessaire pour traiter votre message.'
    setErrors(e)
    if (Object.keys(e).length) {
      document.getElementById(Object.keys(e)[0])?.focus()
      return
    }
    setStatus('sending')
    try {
      setStatus(await submitForm(`Contact site — ${v.objet}`, LABELS, v))
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <PageHero eyebrow="Échangeons" title="Contact" intro="Une question, un projet de partenariat, une demande d’information ? Écrivez-nous." />
      <section className="section soft">
        <div className="container split" style={{ alignItems: 'start' }}>
          <div>
            <h2>Nos coordonnées</h2>
            <ul className="contact-list">
              <li>
                <span className="icon-chip tone-blue"><Icon name="pin" /></span>
                <span><strong>Adresse</strong>{ORG.address}</span>
              </li>
              <li>
                <span className="icon-chip tone-green"><Icon name="mail" /></span>
                <span><strong>E-mail</strong><a href={`mailto:${ORG.email}`}>{ORG.email}</a></span>
              </li>
              <li>
                <span className="icon-chip tone-navy"><Icon name="phone" /></span>
                <span>
                  <strong>Téléphones</strong>
                  {ORG.phones.map((p) => (
                    <a key={p} href={`tel:${p.replace(/\s/g, '')}`} style={{ display: 'block' }}>{p}</a>
                  ))}
                </span>
              </li>
            </ul>
            {socials.length > 0 && (
              <div className="socials" style={{ marginTop: 24 }}>
                {socials.map((s) => (
                  <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name} style={{ background: 'var(--navy)', color: '#fff' }}>
                    <Icon name={s.icon} />
                  </a>
                ))}
              </div>
            )}
            <iframe
              className="map-frame"
              title="Localisation : Boulevard Alpha, Ziguinchor"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-16.31%2C12.54%2C-16.23%2C12.6&layer=mapnik&marker=12.5681%2C-16.2719"
            />
            <p style={{ fontSize: '0.85rem', color: 'var(--text-soft)', marginTop: 8 }}>
              Carte centrée sur Ziguinchor — l’emplacement exact du siège reste à préciser.
            </p>
          </div>

          <div className="form-card">
            <h2>Écrivez-nous</h2>
            {status === 'sent' || status === 'mail' || status === 'error' ? (
              <FormResult status={status} onReset={() => { setV(empty); setStatus('idle') }} />
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <div className="form-grid">
                  <Field id="nom" label="Nom" required error={errors.nom}>
                    <input type="text" autoComplete="name" value={v.nom} onChange={(e) => set('nom', e.target.value)} {...aria('nom', errors)} />
                  </Field>
                  <Field id="email" label="Adresse e-mail" required error={errors.email}>
                    <input type="email" autoComplete="email" value={v.email} onChange={(e) => set('email', e.target.value)} {...aria('email', errors)} />
                  </Field>
                  <Field id="telephone" label="Téléphone" hint="Facultatif">
                    <input type="tel" autoComplete="tel" value={v.telephone} onChange={(e) => set('telephone', e.target.value)} {...aria('telephone', errors, true)} />
                  </Field>
                  <Field id="objet" label="Objet" required error={errors.objet}>
                    <input type="text" value={v.objet} onChange={(e) => set('objet', e.target.value)} {...aria('objet', errors)} />
                  </Field>
                  <Field id="message" label="Message" required full error={errors.message}>
                    <textarea value={v.message} onChange={(e) => set('message', e.target.value)} {...aria('message', errors)} />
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
                        J’accepte que mes données soient utilisées pour répondre à ma demande (
                        <Link to="/confidentialite">politique de confidentialité</Link>). <span className="req">*</span>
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
                  <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
                    {status === 'sending' ? 'Envoi en cours…' : 'Envoyer le message'} <Icon name="arrow" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
