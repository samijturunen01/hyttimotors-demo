import type { RefObject } from 'react'
import { useLocation } from 'react-router'
import { useGsapEffect } from '../core/motion/gsap'

/**
 * Calm scroll reveal for [data-reveal] elements: a short rise + fade as they enter the viewport.
 * Only elements that start below the fold are animated, so nothing that is already visible ever
 * flickers, and content is fully readable without JavaScript or with reduced motion (skipped by
 * useGsapEffect). Re-runs after every page change.
 */
export function useReveal(scope: RefObject<HTMLElement | null>) {
  const { pathname } = useLocation()
  useGsapEffect(
    ({ gsap }) => {
      const fold = window.innerHeight * 0.92
      const els = gsap.utils.toArray<HTMLElement>('[data-reveal]').filter((el) => el.getBoundingClientRect().top > fold)
      for (const el of els) {
        gsap.from(el, {
          y: 28,
          autoAlpha: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        })
      }
    },
    [pathname],
    scope,
  )
}
