import { useEffect } from 'react'

export default function useScrollReveal() {
  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll('[data-reveal]'),
    )

    if (elements.length === 0) return undefined

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (reduceMotion || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return undefined
    }

    const reveal = (element) => {
      element.classList.add('is-visible')
      observer.unobserve(element)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) reveal(entry.target)
        })
      },
      { threshold: 0, rootMargin: '0px 0px -48px 0px' },
    )

    elements.forEach((element) => observer.observe(element))

    let frame = 0

    // Safety net for fast anchor jumps: anything at or above the fold is
    // shown even if the observer never saw it enter the viewport.
    const revealReached = () => {
      frame = 0
      const viewportBottom = window.innerHeight

      elements.forEach((element) => {
        if (
          !element.classList.contains('is-visible') &&
          element.getBoundingClientRect().top < viewportBottom
        ) {
          reveal(element)
        }
      })
    }

    const scheduleReveal = () => {
      if (!frame) frame = window.requestAnimationFrame(revealReached)
    }

    revealReached()
    window.addEventListener('scroll', scheduleReveal, { passive: true })
    window.addEventListener('resize', scheduleReveal)
    window.addEventListener('hashchange', scheduleReveal)

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', scheduleReveal)
      window.removeEventListener('resize', scheduleReveal)
      window.removeEventListener('hashchange', scheduleReveal)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])
}
