import { useState, type ChangeEvent, type FormEvent } from 'react'
import { buildMailtoUrl, validateQuoteRequest } from '../lib/quoteRequest'
import type { QuoteRequest, QuoteRequestErrors } from '../types'

const initialValues: QuoteRequest = {
  lastName: '',
  firstName: '',
  email: '',
  message: '',
}

interface QuoteFormProps {
  onHandoff?: (url: string) => void
}

export function QuoteForm({ onHandoff }: QuoteFormProps) {
  const [values, setValues] = useState<QuoteRequest>(initialValues)
  const [errors, setErrors] = useState<QuoteRequestErrors>({})
  const [status, setStatus] = useState('')

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const field = event.target.name as keyof QuoteRequest
    setValues((current) => ({ ...current, [field]: event.target.value }))
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }))
    if (status) setStatus('')
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validateQuoteRequest(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus('Vérifiez les champs indiqués avant de continuer.')
      const firstInvalid = Object.keys(nextErrors)[0]
      document.getElementById(firstInvalid)?.focus()
      return
    }

    setStatus('Votre application e-mail va s’ouvrir avec votre demande préremplie.')
    const url = buildMailtoUrl(values)
    if (onHandoff) onHandoff(url)
    else window.location.assign(url)
  }

  const fieldError = (field: keyof QuoteRequest) => errors[field]

  return (
    <form className="quote-form" noValidate onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="lastName">Nom</label>
          <input
            id="lastName"
            name="lastName"
            autoComplete="family-name"
            value={values.lastName}
            onChange={handleChange}
            aria-invalid={Boolean(fieldError('lastName'))}
            aria-describedby={fieldError('lastName') ? 'lastName-error' : undefined}
          />
          {fieldError('lastName') && <span id="lastName-error" className="field-error">{fieldError('lastName')}</span>}
        </div>
        <div className="form-field">
          <label htmlFor="firstName">Prénom</label>
          <input
            id="firstName"
            name="firstName"
            autoComplete="given-name"
            value={values.firstName}
            onChange={handleChange}
            aria-invalid={Boolean(fieldError('firstName'))}
            aria-describedby={fieldError('firstName') ? 'firstName-error' : undefined}
          />
          {fieldError('firstName') && <span id="firstName-error" className="field-error">{fieldError('firstName')}</span>}
        </div>
      </div>
      <div className="form-field">
        <label htmlFor="email">E-mail</label>
        <input
          id="email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          value={values.email}
          onChange={handleChange}
          aria-invalid={Boolean(fieldError('email'))}
          aria-describedby={fieldError('email') ? 'email-error' : undefined}
        />
        {fieldError('email') && <span id="email-error" className="field-error">{fieldError('email')}</span>}
      </div>
      <div className="form-field">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows={6}
          value={values.message}
          onChange={handleChange}
          aria-invalid={Boolean(fieldError('message'))}
          aria-describedby={fieldError('message') ? 'message-error' : undefined}
        />
        {fieldError('message') && <span id="message-error" className="field-error">{fieldError('message')}</span>}
      </div>
      <div className="form-actions">
        <button className="button button-light" type="submit">Envoyer</button>
        <p className="form-status" aria-live="polite">{status}</p>
      </div>
    </form>
  )
}
