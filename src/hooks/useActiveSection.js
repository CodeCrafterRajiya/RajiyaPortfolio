import { useEffect, useState } from 'react'

export default function useActiveSection(ids) {
  const [activeSection, setActiveSection] = useState('')
  const key = ids.join('|')

  useEffect(() => {
    const sections = key
      .split('|')
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (sections.length === 0) return undefined

    let frame = 0

    const update = () => {
      frame = 0
      const marker = window.innerHeight * 0.35
      let current = sections[0].id

      for (const section of sections) {
        if (section.getBoundingClientRect().top <= marker) {
          current = section.id
        }
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4

      if (nearBottom) {
        current = sections[sections.length - 1].id
      }

      setActiveSection((previous) =>
        previous === current ? previous : current,
      )
    }

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [key])

  return activeSection
}
