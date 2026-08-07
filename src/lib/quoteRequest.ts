import type { QuoteRequest, QuoteRequestErrors } from '../types'

export const CONTACT_EMAIL = 'younes.kadiri@accelerate-agency.fr'

export function validateQuoteRequest(values: QuoteRequest): QuoteRequestErrors {
  const errors: QuoteRequestErrors = {}

  if (!values.lastName.trim()) errors.lastName = 'Indiquez votre nom.'
  if (!values.firstName.trim()) errors.firstName = 'Indiquez votre prénom.'

  const email = values.email.trim()
  if (!email) {
    errors.email = 'Indiquez votre adresse e-mail.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Saisissez une adresse e-mail valide.'
  }

  if (!values.message.trim()) errors.message = 'Décrivez brièvement votre projet.'

  return errors
}

export function buildMailtoUrl(values: QuoteRequest): string {
  const cleaned = {
    lastName: values.lastName.trim(),
    firstName: values.firstName.trim(),
    email: values.email.trim(),
    message: values.message.trim(),
  }
  const subject = `Demande de devis - ${cleaned.firstName} ${cleaned.lastName}`
  const body = [
    'Bonjour Accelerate Agency,',
    '',
    cleaned.message,
    '',
    `Nom : ${cleaned.lastName}`,
    `Prénom : ${cleaned.firstName}`,
    `E-mail : ${cleaned.email}`,
  ].join('\r\n')

  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
