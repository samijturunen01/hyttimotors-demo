import { useId } from 'react'
import { LOGO_VIEWBOX, logoInner } from './logoMarkup'

/**
 * The Hyttimotors logo (see logoMarkup.ts). Parts carry class names (logo-wing-l/-r,
 * logo-word-l/-r, logo-plug, logo-spark, logo-glow) so the homepage intro can animate them.
 */
export function Logo({ className, title = 'Hyttimotors', decorative = false }: { className?: string; title?: string; decorative?: boolean }) {
  const prefix = `lg${useId().replace(/[^a-zA-Z0-9]/g, '')}-`
  return (
    <svg
      viewBox={LOGO_VIEWBOX}
      className={className}
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : title}
      focusable="false"
      dangerouslySetInnerHTML={{ __html: logoInner(prefix) }}
    />
  )
}
