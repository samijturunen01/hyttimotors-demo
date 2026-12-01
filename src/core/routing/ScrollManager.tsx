import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router'
import { endIntro } from '../intro'
import { prefersReducedMotion } from '../motion/reduced-motion'
import { refreshScrollTriggers } from '../motion/registry'

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

/** Saved scroll positions per history entry (memory only – nothing is persisted). */
const positions = new Map<string, number>()

/** Move focus to a fragment target like a native in-page link would, without scrolling. */
export function focusTarget(el: HTMLElement) {
  if (!el.hasAttribute('tabindex') && !/^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(el.tagName)) {
    el.setAttribute('tabindex', '-1')
  }
  el.focus({ preventScroll: true })
}

/**
 * Scroll behaviour for client-side navigation (Master Prompt §9, Hermes §5):
 *  - PUSH/REPLACE to another page → opens instantly at the top (no visible scrolling, no curtains)
 *  - same page without a hash (logo, "Etusivu" on the home page) → back to the top
 *  - links with a #hash → to the section (smooth on the same page unless reduced motion is
 *    requested, instant when arriving from another page); the sticky header offset comes from
 *    CSS scroll-padding-top (useStickyHeaderOffset)
 *  - browser back/forward (POP) → restores the saved position of that history entry
 *  - first load with a #hash → re-aligns the section after hydration (fonts/header measured)
 * Any in-app navigation also ends the homepage intro, so it never replays on internal navigation.
 */
export function ScrollManager() {
  const location = useLocation()
  const navType = useNavigationType()
  const first = useRef(true)
  const prevPath = useRef(location.pathname)
  const keyRef = useRef(location.key)

  // One listener for the session. Positions are filed under the entry that is current when the
  // scroll happens; keyRef switches synchronously in the layout phase, so the new page's
  // scroll-to-top never overwrites the position of the page being left.
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    let raf = 0
    const save = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => positions.set(keyRef.current, window.scrollY))
    }
    window.addEventListener('scroll', save, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', save)
    }
  }, [])

  useIsoLayoutEffect(() => {
    const samePage = prevPath.current === location.pathname
    prevPath.current = location.pathname
    keyRef.current = location.key
    const target = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null

    if (first.current) {
      first.current = false
      // The browser already jumped to the fragment before hydration; align it again once the
      // header offset is known and late layout (fonts) has settled.
      if (target) requestAnimationFrame(() => target.scrollIntoView({ block: 'start', behavior: 'instant' }))
      return
    }

    endIntro()
    const smooth = !prefersReducedMotion()

    if (navType === 'POP') {
      window.scrollTo({ top: positions.get(location.key) ?? 0, left: 0, behavior: 'instant' })
    } else if (target) {
      target.scrollIntoView({ block: 'start', behavior: samePage && smooth ? 'smooth' : 'instant' })
      focusTarget(target)
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: samePage && smooth ? 'smooth' : 'instant' })
    }
    // Only a new page changes the layout. ScrollTrigger.refresh() saves and restores the scroll
    // position, which would cancel a smooth same-page scroll (logo / section link) mid-way.
    if (!samePage) refreshScrollTriggers()
  }, [location.key])

  return null
}
