import { lazy, Suspense } from 'react'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { PremiumIntroMotion } from './components/PremiumIntroMotion'
import { QuoteForm } from './components/QuoteForm'
import { Reveal } from './components/Reveal'

const HeroScene = lazy(() => import('./components/HeroScene'))

const services = [
  {
    title: 'Site web',
    icon: '/assets/service-website-design.png',
    alt: 'Icône de création de site web',
    copy: (
      <>
        Création de sites vitrines professionnels, optimisés pour le référencement (SEO), rapides et adaptés mobile.
        <br /><br />
        Idéal pour présenter votre activité et générer des contacts.
      </>
    ),
  },
  {
    title: <>Logos &amp;<br />identité visuelle</>,
    icon: '/assets/service-brand-identity.png',
    alt: 'Icône de création graphique',
    copy: 'Conception de logos uniques et chartes graphiques pour renforcer votre image de marque et vous démarquer de la concurrence.',
  },
  {
    title: <>Gestion et visuels<br />réseaux sociaux</>,
    icon: '/assets/service-social-media.png',
    alt: 'Icône de communication sur les réseaux sociaux',
    copy: 'Création de posts et contenus visuels pour réseaux sociaux afin d’améliorer votre visibilité et votre engagement.',
  },
  {
    title: <>Goodies / Supports<br />de communication</>,
    icon: '/assets/service-print-support.png',
    alt: 'Icône de supports imprimés',
    copy: (
      <>
        Création de flyers, cartes de visite, papeterie et documents d’entreprise pour une communication cohérente et professionnelle.
        <br /><br />
        Objets publicitaires et supports personnalisés pour renforcer votre notoriété.
      </>
    ),
  },
]

function App() {
  return (
    <>
      <PremiumIntroMotion />
      <a className="skip-link" href="#main-content">Aller au contenu</a>
      <Header />
      <main id="main-content">
        <section id="accueil" className="hero" aria-labelledby="hero-title">
          <Suspense fallback={null}><HeroScene /></Suspense>
          <div className="hero-art" aria-hidden="true">
            <span className="orbit orbit-large" />
            <span className="orbit orbit-small" />
            <img className="hero-arrow" src="/assets/decor-polygon-2.svg" alt="" />
          </div>
          <div className="hero-content">
            <h1 id="hero-title">
              <span data-hero-line>Accélérez votre impact,</span>
              <span data-hero-line>Boostez votre visibilité.</span>
            </h1>
            <p data-hero-copy>Votre agence de communication digitale.</p>
            <a className="button button-primary" href="#services" data-hero-copy>Découvrir</a>
          </div>
        </section>

        <section className="intro-wrap" aria-label="Présentation d’Accelerate Agency">
          <div className="diagonal diagonal-charcoal" aria-hidden="true" />
          <Reveal className="intro-panel">
            <div className="intro-brand">
              <img src="/assets/logo-white.png" alt="Accelerate" width="567" height="192" />
            </div>
            <div className="intro-copy">
              <p>Vous recherchez une agence de communication digitale pour créer votre site web, votre logo ou vos supports marketing&nbsp;?</p>
              <p>Accelerate Agency vous accompagne dans tous vos projets, de la création à la mise en place.<br />Contactez-nous dès maintenant pour discuter de vos besoins et recevoir un devis personnalisé rapide.</p>
              <a className="button button-light" href="#contact">Demander un devis</a>
            </div>
          </Reveal>
        </section>

        <section id="a-propos" className="about-section" aria-label="Qui sommes nous">
          <div className="about-bg" aria-hidden="true" />
          <div className="section-shell about-grid">
            <Reveal className="about-visual">
              <img src="/assets/illustration-about.svg" alt="Illustration d’un créatif tenant une ampoule" width="370" height="860" loading="lazy" />
            </Reveal>
            <div className="about-copy">
              <Reveal className="dark-panel">
                <h2>Qui sommes nous&nbsp;?</h2>
                <p>Accelerate Agency est une agence de communication spécialisée en création digitale et branding.</p>
                <p>Nous aidons les entreprises, startups et entrepreneurs à développer leur visibilité grâce à une stratégie visuelle cohérente et impactante.</p>
              </Reveal>
              <Reveal className="dark-panel mission-panel">
                <h2>Notre mission&nbsp;:</h2>
                <p>Créer une image professionnelle qui inspire confiance et génère des opportunités.</p>
                <p>Nous combinons création de site internet, design graphique et communication digitale pour offrir une présence forte, aussi bien en ligne qu’hors ligne.</p>
              </Reveal>
            </div>
          </div>
          <div className="violet-slice" aria-hidden="true" />
        </section>

        <section id="services" className="services-section" aria-labelledby="services-title">
          <div className="section-shell services-frame">
            <h2 id="services-title">Nos services&nbsp;:</h2>
            <div className="services-layout">
              <div className="service-list">
                {services.map((service, index) => (
                  <Reveal className="service-item" key={index}>
                    <img src={service.icon} alt={service.alt} width="83" height="83" loading="lazy" />
                    <div>
                      <h3>{service.title}</h3>
                      <p>{service.copy}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
              <Reveal className="services-visual">
                <img src="/assets/illustration-services.svg" alt="Illustration d’une créatrice présentant des formes graphiques" width="663" height="981" loading="lazy" />
              </Reveal>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section" aria-labelledby="contact-title">
          <div className="contact-diagonal" aria-hidden="true" />
          <div className="section-shell contact-layout">
            <Reveal className="contact-visual">
              <img src="/assets/illustration-contact.svg" alt="Illustration d’une créatrice en mouvement" width="737" height="970" loading="lazy" />
            </Reveal>
            <Reveal className="contact-card">
              <div className="contact-intro">
                <img src="/assets/contact-invoice.png" alt="" width="64" height="64" loading="lazy" />
                <div>
                  <h2 id="contact-title">Demander un devis</h2>
                  <p>Accelerate Agency vous accompagne dans tous vos projets, de la création à la mise en place.</p>
                  <p>Contactez-nous dès maintenant pour discuter de vos besoins et recevoir un devis personnalisé rapide.</p>
                  <p className="contact-direct">
                    Contact direct&nbsp;: <a href="mailto:younes.kadiri@accelerate-agency.fr">younes.kadiri@accelerate-agency.fr</a>
                  </p>
                </div>
              </div>
              <QuoteForm />
            </Reveal>
          </div>
          <div className="footer-slice" aria-hidden="true" />
        </section>
      </main>
      <Footer />
    </>
  )
}

export default App
