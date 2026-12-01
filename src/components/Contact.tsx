import { ArrowUpRight, Clock, Mail, MapPin, Navigation, Phone } from 'lucide-react'
import type { ReactNode } from 'react'
import { ClickToLoadEmbed } from '../core/media/ClickToLoadEmbed'
import { EmailLink, ExternalLink, PhoneLink } from '../core/media/links'
import { track } from '../core/analytics'
import { company } from '../data/company'
import { Container, InquiryButton, CallButton } from './ui'

/** Contact facts as a stacked list, for dark surfaces. */
export function ContactFacts({ className = '' }: { className?: string }) {
  // dt/dd must be direct children of the row <div> (axe: definition-list / dlitem).
  const row = (icon: ReactNode, label: string, value: ReactNode) => (
    <div className="grid grid-cols-[1.25rem_1fr] gap-x-4 border-t border-white/10 py-4">
      <dt className="eyebrow col-span-2 grid grid-cols-subgrid items-center text-[0.72rem] text-chrome">
        <span aria-hidden="true" className="text-spark">
          {icon}
        </span>
        {label}
      </dt>
      <dd className="col-start-2 mt-1 text-lg">{value}</dd>
    </div>
  )
  return (
    <dl className={className}>
      {row(<Phone className="size-5" />, 'Puhelin', <PhoneLink phone={company.phone} location="contact_facts" className="mono tabular text-2xl font-medium hover:text-ember" />)}
      {row(<Mail className="size-5" />, 'Sähköposti', <EmailLink email={company.email} location="contact_facts" className="break-all underline decoration-white/30 underline-offset-4 hover:decoration-white" />)}
      {row(
        <MapPin className="size-5" />,
        'Korjaamo',
        <>
          {company.street}, {company.postalCode} {company.city}
        </>,
      )}
      {row(<Clock className="size-5" />, 'Aukioloajat', company.hoursLong)}
    </dl>
  )
}

/** Google Maps embed loaded only on request (no API key, no requests before consent to load). */
export function LocationMap() {
  return (
    <div className="overflow-hidden border border-ink/15 bg-white">
      <ClickToLoadEmbed
        title={`Kartta: ${company.name}, ${company.street}, ${company.postalCode} ${company.city}`}
        src={company.mapsEmbedUrl}
        buttonLabel="Näytä kartta"
        className="relative aspect-[4/3] w-full bg-paper-2 sm:aspect-[16/9]"
        frameClassName="absolute inset-0 h-full w-full border-0"
        buttonClassName="btn btn-primary absolute bottom-5 left-5"
      >
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgb(191_20_0/0.10),transparent_45%),repeating-linear-gradient(0deg,transparent_0_39px,rgb(20_20_20/0.06)_39px_40px),repeating-linear-gradient(90deg,transparent_0_39px,rgb(20_20_20/0.06)_39px_40px)]" />
        <div className="absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-full text-center">
          <span aria-hidden="true" className="mx-auto block size-5 rotate-45 bg-ignition shadow-[0_0_0_6px_rgb(191_20_0/0.18)]" />
        </div>
        <div className="absolute inset-x-5 top-5 max-w-md">
          <p className="text-lg font-bold">
            {company.street}, {company.postalCode} {company.city}
          </p>
          <p className="mt-1 text-sm text-ink-soft">Kartta ladataan Google Mapsista vasta, kun avaat sen.</p>
        </div>
      </ClickToLoadEmbed>
      <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-ink/10 px-5 py-4">
        <ExternalLink href={company.directionsUrl} className="link-arrow" onClick={() => track('directions_click', { location: 'map' })}>
          <Navigation aria-hidden="true" className="size-4" /> Katso reittiohjeet
        </ExternalLink>
        <ExternalLink href={company.mapsUrl} className="link-arrow">
          Avaa Google Mapsissa <ArrowUpRight aria-hidden="true" className="size-4" />
        </ExternalLink>
      </div>
    </div>
  )
}

/** Closing call to action used at the end of pages. */
export function CtaBand({
  title,
  text,
  topic,
  location,
}: {
  title: ReactNode
  text: ReactNode
  topic?: string
  location: string
}) {
  return (
    <section className="on-dark relative overflow-hidden bg-oil text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-ignition lg:hidden" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-1/2 hidden h-[140%] w-[52%] -translate-y-1/2 bg-ignition [clip-path:polygon(22%_0,100%_0,100%_100%,0_100%)] lg:block" />
      <Container className="relative grid gap-10 py-16 sm:py-20 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:py-24">
        <div data-reveal="" className="cq">
          <h2 className="display display-lg max-w-[19ch]">{title}</h2>
          <p className="lead mt-5 max-w-[52ch] text-white/80">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-start lg:pl-16" data-reveal="">
          <InquiryButton topic={topic} location={location} className="lg:bg-oil lg:shadow-none lg:hover:bg-graphite" />
          <CallButton location={location} className="lg:border-white/70" />
          <p className="text-sm text-white/85">
            {company.street}, {company.city} · avoinna {company.hoursShort}
          </p>
        </div>
      </Container>
    </section>
  )
}
