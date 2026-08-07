import { useLayoutEffect } from 'react'
import { gsap } from 'gsap'

export function PremiumIntroMotion() {
  useLayoutEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (media.matches) return

    const context = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: 'power4.out' } })
      timeline
        .from('[data-hero-line]', { y: 44, autoAlpha: 0, duration: 1.05, stagger: 0.1 })
        .from('[data-hero-copy]', { y: 22, autoAlpha: 0, duration: 0.75, stagger: 0.08 }, '-=0.55')
        .from('.hero-art', { autoAlpha: 0, scale: 0.94, duration: 1.2 }, '-=0.95')
        .from('.orbit', { autoAlpha: 0, scale: 0.82, duration: 0.9, stagger: 0.08 }, '-=1.05')
    })

    return () => context.revert()
  }, [])

  return null
}
