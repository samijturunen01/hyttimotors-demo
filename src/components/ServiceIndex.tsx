import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { track } from '../core/analytics'
import { services } from '../data/services'

/**
 * Numbered, editorial service index (not a card grid): one row per service with its benefit,
 * scope and – where published – the price. The parts row closes the list.
 */
export function ServiceIndex({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark'
  const rows = [
    ...services.map((s) => ({ to: s.path, name: s.name, summary: s.summary, tag: s.tag, price: s.price, id: s.id })),
    {
      to: '/varaosat',
      name: 'Varaosat ja tarvikkeet',
      summary: 'Honda- ja Suzuki-perämoottorien osat, Yamahan alkuperäiset varaosat – myös kelkkoihin ja mönkijöihin – sekä BRP-osia varastosta.',
      tag: 'Kysy osanumerolla',
      price: undefined,
      id: 'parts',
    },
  ]
  return (
    <ol className={`border-t ${dark ? 'border-white/15' : 'border-ink/20'}`}>
      {rows.map((r, i) => (
        <li key={r.id} className={`border-b ${dark ? 'border-white/15' : 'border-ink/20'}`} data-reveal="">
          <Link
            to={r.to}
            onClick={() => track('service_interest', { service: r.id, location: 'service_index' })}
            className={`group grid gap-x-8 gap-y-2 py-7 sm:grid-cols-[4rem_1fr_2.75rem] sm:items-baseline lg:grid-cols-[5rem_1.1fr_1.3fr_2.75rem] lg:py-9 ${
              dark ? 'hover:bg-white/[0.03]' : 'hover:bg-ink/[0.025]'
            }`}
          >
            <span aria-hidden="true" className={`mono text-sm ${dark ? 'text-chrome' : 'text-ink-soft'}`}>
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className="cq block">
              <span className="display display-md block transition-colors group-hover:text-ignition">{r.name}</span>
              <span className={`mono mt-2 block text-xs font-normal uppercase tracking-[0.12em] [font-stretch:100%] ${dark ? 'text-chrome' : 'text-ink-soft'}`}>{r.tag}</span>
            </span>
            <span className={`block sm:col-start-2 lg:col-start-auto ${dark ? 'text-white/75' : 'text-ink-soft'}`}>
              {r.summary}
              {r.price && (
                <span className={`mono tabular mt-3 flex flex-wrap items-baseline gap-x-2 text-sm font-medium ${dark ? 'text-white' : 'text-ink'}`}>
                  <span className={`text-xs uppercase tracking-[0.12em] ${dark ? 'text-chrome' : 'text-ignition'}`}>Hinta</span>
                  {r.price}
                </span>
              )}
            </span>
            <span className="mt-3 flex items-center sm:col-start-3 sm:row-start-1 sm:mt-0 sm:justify-end lg:col-start-auto lg:row-start-auto">
              <span
                aria-hidden="true"
                className={`grid size-11 shrink-0 place-items-center rounded-full border transition-colors group-hover:border-ignition group-hover:bg-ignition group-hover:text-white ${
                  dark ? 'border-white/30' : 'border-ink/30'
                }`}
              >
                <ArrowRight className="size-5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ol>
  )
}
