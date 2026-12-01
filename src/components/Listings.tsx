import { ChevronDown, Expand } from 'lucide-react'
import { useMemo, useState } from 'react'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { CATEGORY_LABELS, formatDate, listingQuery, listingsByDate, type Listing, type ListingCategory } from '../data/listings'
import { useLightbox } from './Lightbox'
import { InquiryButton } from './ui'

function Price({ l }: { l: Listing }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
      <span className="mono tabular text-2xl font-medium tracking-tight">{l.price}</span>
      {l.priceNote && <span className="text-sm text-ink-soft">{l.priceNote}</span>}
      {l.normalPrice && (
        <span className="text-sm text-ink-soft">
          {l.normalLabel ?? 'ovh'} <s className="mono tabular">{l.normalPrice}</s>
        </span>
      )}
    </div>
  )
}

export function ListingCard({ listing: l, onZoom, headingLevel = 'h3' }: { listing: Listing; onZoom: (el: HTMLElement) => void; headingLevel?: 'h2' | 'h3' }) {
  const H = headingLevel
  const offer = Boolean(l.normalPrice)
  return (
    <article className="flex h-full flex-col border border-ink/15 bg-white">
      <button type="button" onClick={(e) => onZoom(e.currentTarget)} className="group relative block overflow-hidden bg-[#f7f6f3]">
        <ResponsiveImage
          name={l.image}
          alt=""
          sizes="(min-width: 1280px) 320px, (min-width: 768px) 33vw, (min-width: 520px) 50vw, 100vw"
          className="block aspect-[4/3]"
          imgClassName="h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <span className="sr-only">Suurenna kuva: {l.title}</span>
        <Expand aria-hidden="true" className="absolute right-3 top-3 size-4 text-ink/50 group-hover:text-ink" />
        {offer && <span className="eyebrow absolute left-0 top-3 bg-ignition px-2.5 py-1 text-[0.7rem] text-white">Tarjous</span>}
      </button>
      <div className="flex flex-1 flex-col p-5">
        <p className="eyebrow text-[0.7rem] text-ink-soft">{CATEGORY_LABELS[l.category]}</p>
        <H className="mt-2 text-lg font-bold leading-snug [font-stretch:104%]">{l.title}</H>
        {l.partNo && (
          <p className="mono mt-2 text-sm">
            <span className="text-ink-soft">Nro </span>
            {l.partNo}
          </p>
        )}
        {l.altNumbers && <p className="mono mt-1 text-xs text-ink-soft">{l.altNumbers}</p>}
        {l.notice && <p className="mt-3 border-l-2 border-ignition pl-2.5 text-sm font-semibold">{l.notice}</p>}
        {l.details && (
          <ul className="mt-3 space-y-1 text-sm text-ink-soft">
            {l.details.map((d) => (
              <li key={d} className="flex gap-2">
                <span aria-hidden="true" className="mt-2 size-1 shrink-0 bg-ignition" />
                {d}
              </li>
            ))}
          </ul>
        )}
        {l.fits && (
          <details className="group/fits mt-3 text-sm">
            <summary className="flex cursor-pointer list-none items-center gap-1.5 font-semibold [&::-webkit-details-marker]:hidden">
              Sopii malleihin ({l.fits.length})
              <ChevronDown aria-hidden="true" className="size-4 transition-transform group-open/fits:rotate-180" />
            </summary>
            <ul className="mono mt-2 space-y-0.5 text-xs leading-relaxed text-ink-soft">
              {l.fits.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </details>
        )}
        <div className="mt-auto pt-5">
          <Price l={l} />
          <p className="mt-1 text-xs text-ink-soft">
            {[l.stock && `Varastossa ${l.stock}`, l.added && `Lisätty ${formatDate(l.added)}`, l.priceChecked && `Hinta ${l.priceChecked}`].filter(Boolean).join(' · ')}
          </p>
          <InquiryButton topic="varaosa" product={listingQuery(l)} location="listing" className="mt-4 min-h-11 w-full px-4 py-2.5 text-[0.95rem]">
            Kysy tuotteesta
          </InquiryButton>
        </div>
      </div>
    </article>
  )
}

const FILTERS: Array<{ value: 'all' | ListingCategory; label: string }> = [
  { value: 'all', label: 'Kaikki' },
  { value: 'kelkat', label: CATEGORY_LABELS.kelkat },
  { value: 'peramoottorit', label: CATEGORY_LABELS.peramoottorit },
  { value: 'muut', label: CATEGORY_LABELS.muut },
]

/** Filterable list of items for sale; each image opens the viewer, each card links to the form. */
export function ListingBrowser() {
  const [category, setCategory] = useState<'all' | ListingCategory>('all')
  const [offersOnly, setOffersOnly] = useState(false)
  const shown = useMemo(
    () => listingsByDate.filter((l) => (category === 'all' || l.category === category) && (!offersOnly || l.normalPrice)),
    [category, offersOnly],
  )
  const { open, view } = useLightbox(
    shown.map((l) => ({ image: l.image, alt: l.title, caption: `${l.title} – ${l.price}` })),
    'Tuotekuva',
  )
  const count = (c: 'all' | ListingCategory) => listingsByDate.filter((l) => c === 'all' || l.category === c).length

  return (
    <div>
      <div className="flex flex-col gap-4 border-y border-ink/15 py-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Rajaa tuoteryhmän mukaan" className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              aria-pressed={category === f.value}
              onClick={() => setCategory(f.value)}
              className="min-h-11 rounded-full border-[1.5px] border-ink/25 px-4 text-[0.95rem] font-semibold hover:border-ink aria-pressed:border-oil aria-pressed:bg-oil aria-pressed:text-white"
            >
              {f.label} <span className="mono ml-1 text-xs opacity-70">{count(f.value)}</span>
            </button>
          ))}
        </div>
        <label className="inline-flex min-h-11 cursor-pointer items-center gap-3 font-semibold">
          <input type="checkbox" checked={offersOnly} onChange={(e) => setOffersOnly(e.target.checked)} className="size-5 accent-[#bf1400]" />
          Näytä vain alennetut
        </label>
      </div>
      <p className="mt-4 text-sm text-ink-soft" aria-live="polite">
        {shown.length} tuotetta – uusimmat ensin.
      </p>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {shown.map((l, i) => (
          <li key={l.id}>
            <ListingCard listing={l} onZoom={(el) => open(i, el)} headingLevel="h2" />
          </li>
        ))}
      </ul>
      {view}
    </div>
  )
}
