import { ArrowRight, Check } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { services } from '../data/services'
import { CallButton, Container, InquiryButton } from './ui'

/** Numbered list of concrete work items (what the customer actually gets). */
export function WorkList({ items }: { items: ReadonlyArray<{ title: string; text: ReactNode }> }) {
  return (
    <ol className="grid gap-x-12 border-t border-ink/20 sm:grid-cols-2">
      {items.map((it, i) => (
        <li key={it.title} className="grid grid-cols-[2.75rem_1fr] gap-3 border-b border-ink/20 py-6" data-reveal="">
          <span aria-hidden="true" className="mono pt-1 text-sm text-ignition">
            {String(i + 1).padStart(2, '0')}
          </span>
          <div>
            <h3 className="text-xl font-bold [font-stretch:106%]">{it.title}</h3>
            <div className="mt-2 text-ink-soft">{it.text}</div>
          </div>
        </li>
      ))}
    </ol>
  )
}

export function Checklist({ items, className = '' }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((t) => (
        <li key={t} className="flex gap-3">
          <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-ignition" strokeWidth={3} />
          {t}
        </li>
      ))}
    </ul>
  )
}

/** "Kerro yhteydenotossa" card with the two contact actions. */
export function ContactChecklist({ items, topic, location, title = 'Kerro yhteydenotossa' }: { items: readonly string[]; topic: string; location: string; title?: string }) {
  return (
    <div className="bg-white p-6 sm:p-8" data-reveal="">
      <p className="text-xl font-bold [font-stretch:106%]">{title}</p>
      <Checklist items={items} className="mt-5" />
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <InquiryButton topic={topic} location={location} />
        <CallButton location={location} tone="light" />
      </div>
    </div>
  )
}

/** Large price statement for services with a published price. */
export function PricePanel({ label, price, lines, note }: { label: string; price: string; lines?: readonly string[]; note?: ReactNode }) {
  return (
    <div className="on-dark border-l-4 border-ignition bg-oil p-6 text-white sm:p-8" data-reveal="">
      <p className="eyebrow text-chrome">{label}</p>
      <p className="mono tabular mt-3 text-4xl font-medium tracking-tight sm:text-5xl">{price}</p>
      {lines && (
        <ul className="mt-5 space-y-2 border-t border-white/10 pt-5 text-white/85">
          {lines.map((l) => (
            <li key={l} className="flex gap-3">
              <span aria-hidden="true" className="wing-mark mt-2 text-[0.5rem]" />
              {l}
            </li>
          ))}
        </ul>
      )}
      {note && <p className="mt-5 text-sm text-chrome">{note}</p>}
    </div>
  )
}

/** Links to the other services (internal navigation between service pages). */
export function RelatedServices({ current }: { current: string }) {
  const others = services.filter((s) => s.id !== current)
  return (
    <section className="bg-paper-2 py-14 sm:py-20" aria-labelledby="muut-palvelut">
      <Container>
        <h2 id="muut-palvelut" className="eyebrow text-ink-soft">
          Muut palvelut
        </h2>
        <ul className="mt-6 grid gap-3 md:grid-cols-3">
          {others.map((s) => (
            <li key={s.id}>
              <Link to={s.path} className="group flex h-full flex-col justify-between gap-6 border border-ink/15 bg-paper p-6 hover:border-ink">
                <span>
                  <span className="block text-xl font-bold [font-stretch:106%] group-hover:text-ignition">{s.name}</span>
                  <span className="mt-2 block text-sm text-ink-soft">{s.summary}</span>
                </span>
                <span className="flex items-center justify-between gap-3">
                  <span className="mono text-sm">{s.price ?? s.tag}</span>
                  <ArrowRight aria-hidden="true" className="size-5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
