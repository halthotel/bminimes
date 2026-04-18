import { useEffect, useRef } from 'react'

export default function useReveal({ threshold = 0.15, stagger = 60 } = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const children = el.querySelectorAll('[data-reveal]')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return

          const targets = entry.target.hasAttribute('data-reveal')
            ? [entry.target]
            : entry.target.querySelectorAll('[data-reveal]')

          targets.forEach((target, i) => {
            setTimeout(() => {
              target.classList.add('revealed')
            }, i * stagger)
          })

          observer.unobserve(entry.target)
        })
      },
      { threshold, rootMargin: '0px 0px -60px 0px' }
    )

    if (children.length > 0) {
      children.forEach((child) => observer.observe(child))
    } else {
      observer.observe(el)
    }

    return () => observer.disconnect()
  }, [threshold, stagger])

  return ref
}