import { describe, expect, it } from 'vitest'
import { buildMailtoUrl, CONTACT_EMAIL, validateQuoteRequest } from './quoteRequest'

describe('validateQuoteRequest', () => {
  it('requires every field and rejects whitespace-only values', () => {
    expect(validateQuoteRequest({ lastName: ' ', firstName: '', email: ' ', message: '\n' })).toEqual({
      lastName: 'Indiquez votre nom.',
      firstName: 'Indiquez votre prénom.',
      email: 'Indiquez votre adresse e-mail.',
      message: 'Décrivez brièvement votre projet.',
    })
  })

  it('rejects malformed email addresses', () => {
    const errors = validateQuoteRequest({
      lastName: 'Kadiri',
      firstName: 'Younes',
      email: 'younes@invalid',
      message: 'Un site vitrine.',
    })
    expect(errors.email).toBe('Saisissez une adresse e-mail valide.')
  })

  it('accepts a complete request', () => {
    expect(validateQuoteRequest({
      lastName: 'Kadiri',
      firstName: 'Younes',
      email: 'younes@example.fr',
      message: 'Un site vitrine.',
    })).toEqual({})
  })
})

describe('buildMailtoUrl', () => {
  it('encodes accents, symbols, line breaks, and all fields safely', () => {
    const url = buildMailtoUrl({
      lastName: 'D’Hôtel',
      firstName: 'Zoé',
      email: 'zoe+web@example.fr',
      message: 'Logo & site ? Budget 50% #été',
    })

    expect(url).toContain(`mailto:${CONTACT_EMAIL}`)
    const query = new URLSearchParams(url.split('?')[1])
    expect(query.get('subject')).toBe('Demande de devis - Zoé D’Hôtel')
    expect(query.get('body')).toContain('Logo & site ? Budget 50% #été')
    expect(query.get('body')).toContain('zoe+web@example.fr')
  })
})
