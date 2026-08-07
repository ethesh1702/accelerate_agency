const footerLinks = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#a-propos', label: 'Qui sommes nous' },
  { href: '#services', label: 'Services' },
  { href: '#contact', label: 'Contact' },
]

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <a className="footer-logo" href="#accueil" aria-label="Accelerate Agency, retour à l'accueil">
          <img src="/assets/logo-dark.png" alt="Accelerate" width="250" height="88" loading="lazy" />
        </a>
        <nav aria-label="Navigation de pied de page">
          <ul>
            {footerLinks.map((link) => (
              <li key={link.href}><a href={link.href}>{link.label}</a></li>
            ))}
          </ul>
        </nav>
        <div className="social-placeholders" aria-label="Réseaux sociaux à venir">
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </div>
      </div>
    </footer>
  )
}
