import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { QuoteForm } from './QuoteForm'

describe('QuoteForm', () => {
  it('shows an error for every empty field and keeps the handoff closed', async () => {
    const user = userEvent.setup()
    const handoff = vi.fn()
    render(<QuoteForm onHandoff={handoff} />)

    await user.click(screen.getByRole('button', { name: 'Envoyer' }))

    expect(await screen.findByText('Indiquez votre nom.')).toBeInTheDocument()
    expect(screen.getByText('Indiquez votre prénom.')).toBeInTheDocument()
    expect(screen.getByText('Indiquez votre adresse e-mail.')).toBeInTheDocument()
    expect(screen.getByText('Décrivez brièvement votre projet.')).toBeInTheDocument()
    expect(handoff).not.toHaveBeenCalled()
  })

  it('creates the email handoff after all fields are valid', async () => {
    const user = userEvent.setup()
    const handoff = vi.fn()
    render(<QuoteForm onHandoff={handoff} />)

    await user.type(screen.getByLabelText('Nom'), 'Martin')
    await user.type(screen.getByLabelText('Prénom'), 'Léa')
    await user.type(screen.getByLabelText('E-mail'), 'lea@example.fr')
    await user.type(screen.getByLabelText('Message'), 'Je souhaite créer un site vitrine.')
    await user.click(screen.getByRole('button', { name: 'Envoyer' }))

    expect(handoff).toHaveBeenCalledTimes(1)
    expect(handoff.mock.calls[0][0]).toContain('mailto:younes.kadiri@accelerate-agency.fr')
    expect(screen.getByText(/application e-mail va s’ouvrir/)).toBeInTheDocument()
  })
})
