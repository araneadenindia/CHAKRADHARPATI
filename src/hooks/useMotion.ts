import { useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return reduced
}

export function useScrollReveals(scopeRef: React.RefObject<HTMLElement | null>, deps: unknown[] = []) {
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const el = scopeRef.current
    if (!el || reduced) return

    const ctx = gsap.context(() => {
      // Single reveals
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((item) => {
        const y = Number(item.dataset.revealY ?? 28)
        const delay = Number(item.dataset.revealDelay ?? 0)
        gsap.fromTo(
          item,
          { opacity: 0, y },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            delay,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: item,
              start: 'top 88%',
              once: true,
            },
          },
        )
      })

      // Stagger groups
      gsap.utils.toArray<HTMLElement>('[data-stagger-group]').forEach((group) => {
        const children = group.querySelectorAll<HTMLElement>('[data-stagger-item]')
        if (!children.length) return
        gsap.fromTo(
          children,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.78,
            stagger: 0.085,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: group,
              start: 'top 86%',
              once: true,
            },
          },
        )
      })

      // Subtle parallax layers
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((item) => {
        const amount = Number(item.dataset.parallax ?? 26)
        gsap.to(item, {
          y: amount,
          ease: 'none',
          scrollTrigger: {
            trigger: item,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        })
      })
    }, el)

    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scopeRef, reduced, ...deps])
}
