import { ArrowRight, ChevronRight, Phone } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { site } from '../../site.config'
import { PhoneLink, ctaClick } from '../core/media/links'
import { ResponsiveImage, type ImageName } from '../core/media/ResponsiveImage'
import { useCurrentRoute } from '../core/routing/hooks'
import { ancestorsOf } from '../core/routing/routes'
import { company } from '../data/company'
import { routes } from '../routes'

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-10 ${className}`}>{children}</div>
}

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p className={`eyebrow flex items-center gap-3 ${className}`}>
      <span aria-hidden="true" className="wing-mark text-[0.62rem]" />
      {children}
    </p>
  )
}

/** Primary CTA: the inquiry form, optionally with a preselected topic. */
export function InquiryButton({
  topic,
  product,
  children = 'Jätä huoltopyyntö',
  location,
  className = '',
}: {
  topic?: string
  product?: string
  children?: ReactNode
  location: string
  className?: string
}) {
  const params = new URLSearchParams()
  if (topic) params.set('aihe', topic)
  if (product) params.set('tuote', product)
  const query = params.toString()
  return (
    <Link to={`/yhteystiedot${query ? `?${query}` : ''}#huoltopyynto`} className={`btn btn-primary ${className}`} onClick={ctaClick(location, 'huoltopyynto')}>
      {children}
      <ArrowRight aria-hidden="true" className="btn-arrow size-5" strokeWidth={2.4} />
    </Link>
  )
}

export function CallButton({ location, tone = 'dark', className = '' }: { location: string; tone?: 'dark' | 'light'; className?: string }) {
  return (
    <PhoneLink phone={company.phone} location={location} className={`btn ${tone === 'dark' ? 'btn-ghost-dark' : 'btn-ghost-light'} ${className}`}>
      <Phone aria-hidden="true" className="size-5" strokeWidth={2.2} />
      <span>
        Soita <span className="mono tabular font-medium">{company.phone}</span>
      </span>
    </PhoneLink>
  )
}

export function TextLink({ to, children, className = '' }: { to: string; children: ReactNode; className?: string }) {
  return (
    <Link to={to} className={`link-arrow ${className}`}>
      {children}
      <ArrowRight aria-hidden="true" className="size-4" strokeWidth={2.4} />
    </Link>
  )
}

/** Visual breadcrumb for nested pages (structured data comes from the head builder). */
export function Breadcrumbs() {
  const route = useCurrentRoute()
  const chain = ancestorsOf(routes, route, site)
  if (!chain.length) return null
  return (
    <nav aria-label="Murupolku" className="text-sm text-chrome">
      <ol className="flex flex-wrap items-center gap-1.5">
        {chain.map((r) => (
          <li key={r.id} className="flex items-center gap-1.5">
            <Link to={r.path} className="underline-offset-4 hover:text-white hover:underline">
              {r.nav?.label ?? r.breadcrumbLabel ?? r.title}
            </Link>
            <ChevronRight aria-hidden="true" className="size-3.5" />
          </li>
        ))}
        <li aria-current="page" className="text-white/90">
          {route.breadcrumbLabel ?? route.nav?.label ?? route.title}
        </li>
      </ol>
    </nav>
  )
}

/** Dark page header for subpages: breadcrumb, H1, lead, CTAs and an optional authentic photo. */
export function PageHeader({
  eyebrow,
  title,
  lead,
  actions,
  image,
  imageAlt = '',
  imageCaption,
  imageClassName = 'object-center',
  aside,
}: {
  eyebrow: string
  title: ReactNode
  lead: ReactNode
  actions?: ReactNode
  image?: ImageName
  imageAlt?: string
  imageCaption?: ReactNode
  /** object-position etc. for the header photo. */
  imageClassName?: string
  aside?: ReactNode
}) {
  return (
    <section className="on-dark relative overflow-hidden bg-oil text-white">
      <div className={`mx-auto grid max-w-[1360px] lg:min-h-[480px] ${image ? 'lg:grid-cols-[1.08fr_1fr]' : ''}`}>
        <div className="cq flex flex-col justify-center px-4 pb-12 pt-8 sm:px-6 lg:px-10 lg:pb-16 lg:pt-12">
          <Breadcrumbs />
          <Eyebrow className="mt-8 text-spark">{eyebrow}</Eyebrow>
          <h1 className="display display-lg mt-4 max-w-[18ch]">{title}</h1>
          <div className="lead mt-5 max-w-[56ch] text-white/80">{lead}</div>
          {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
          {aside}
        </div>
        {image && (
          <figure className="relative min-h-[260px] sm:min-h-[340px] lg:min-h-0">
            <ResponsiveImage
              name={image}
              alt={imageAlt}
              priority
              sizes="(min-width: 1360px) 650px, (min-width: 1024px) 48vw, 100vw"
              className="cut-left absolute inset-0 block"
              imgClassName={`h-full w-full object-cover ${imageClassName}`}
            />
            {imageCaption && (
              <figcaption className="absolute bottom-3 right-3 max-w-[80%] bg-oil/80 px-2.5 py-1.5 text-xs text-white/85 backdrop-blur-sm">{imageCaption}</figcaption>
            )}
          </figure>
        )}
      </div>
    </section>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = 'light',
  className = '',
  id,
}: {
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  tone?: 'light' | 'dark'
  className?: string
  id?: string
}) {
  return (
    <div className={`cq w-full min-w-0 ${className}`} data-reveal="">
      <Eyebrow className={tone === 'dark' ? 'text-spark' : 'text-ignition'}>{eyebrow}</Eyebrow>
      <h2 id={id} className="display display-lg mt-4 max-w-[20ch]">
        {title}
      </h2>
      {intro && <div className={`lead mt-5 max-w-[60ch] ${tone === 'dark' ? 'text-white/75' : 'text-ink-soft'}`}>{intro}</div>}
    </div>
  )
}
