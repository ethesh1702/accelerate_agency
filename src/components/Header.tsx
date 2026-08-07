import { useEffect, useState } from 'react'

const navItems = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#a-propos', label: 'Qui sommes nous' },
  { href: '#services', label: 'Services' },
  { href: '#contact', label: 'Contact' },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  const closeMenu = () => setIsOpen(false)

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand-link" href="#accueil" aria-label="Accelerate Agency, accueil" onClick={closeMenu}>
          <img src="/assets/logo-dark.png" alt="Accelerate" width="220" height="72" />
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className="menu-toggle-label">Menu</span>
          <span className="menu-toggle-lines" aria-hidden="true"><i /><i /></span>
        </button>

        <nav id="primary-navigation" className={isOpen ? 'primary-nav is-open' : 'primary-nav'} aria-label="Navigation principale">
          <ul>
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={closeMenu}>{item.label}</a>
              </li>
            ))}
          </ul>
          <a className="button button-primary header-quote" href="#contact" onClick={closeMenu}>
            Demander un devis
          </a>
        </nav>
      </div>
    </header>
  )
}
