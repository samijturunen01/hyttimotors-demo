import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ResponsiveImage, type ImageName } from '../core/media/ResponsiveImage'

export interface LightboxItem {
  image: ImageName
  alt: string
  caption?: ReactNode
}

/**
 * Accessible fullscreen viewer on the native <dialog> (focus is kept inside, Escape closes,
 * focus returns to the opening button). Arrow keys browse when there is more than one item.
 */
export function useLightbox(items: readonly LightboxItem[], label: string) {
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLElement | null>(null)
  const [index, setIndex] = useState<number | null>(null)

  const open = (i: number, from?: HTMLElement | null) => {
    opener.current = from ?? (document.activeElement as HTMLElement | null)
    setIndex(i)
  }

  useEffect(() => {
    const d = dialog.current
    if (!d) return
    if (index !== null && !d.open) d.showModal()
  }, [index])

  const close = () => dialog.current?.close()
  const step = (delta: number) => setIndex((i) => (i === null ? i : (i + delta + items.length) % items.length))
  const item = index === null ? null : items[index]

  const view = (
    <dialog
      ref={dialog}
      aria-label={label}
      className="lightbox m-auto h-[100svh] max-h-none w-screen max-w-none bg-transparent p-0 text-white backdrop:bg-oil/90"
      onClose={() => {
        setIndex(null)
        opener.current?.focus()
      }}
      onKeyDown={(e) => {
        if (items.length < 2) return
        if (e.key === 'ArrowRight') step(1)
        if (e.key === 'ArrowLeft') step(-1)
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
    >
      {item && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <p className="mono text-sm text-chrome" aria-live="polite">
              {index! + 1} / {items.length}
            </p>
            <button type="button" onClick={close} className="inline-flex min-h-11 items-center gap-2 rounded-[2px] border border-white/30 px-3 font-semibold hover:border-white">
              <X aria-hidden="true" className="size-5" /> Sulje
            </button>
          </div>
          <figure className="relative flex min-h-0 flex-1 flex-col items-center justify-center gap-4 px-4 pb-6 sm:px-16">
            <ResponsiveImage
              key={item.image}
              name={item.image}
              alt={item.alt}
              sizes="100vw"
              className="flex min-h-0 flex-1 items-center justify-center"
              imgClassName="max-h-full w-auto max-w-full object-contain"
            />
            {item.caption && <figcaption className="max-w-3xl text-center text-white/85">{item.caption}</figcaption>}
            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="absolute left-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-oil/70 hover:bg-ignition sm:left-4"
                >
                  <ChevronLeft aria-hidden="true" className="size-6" />
                  <span className="sr-only">Edellinen kuva</span>
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="absolute right-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-oil/70 hover:bg-ignition sm:right-4"
                >
                  <ChevronRight aria-hidden="true" className="size-6" />
                  <span className="sr-only">Seuraava kuva</span>
                </button>
              </>
            )}
          </figure>
        </div>
      )}
    </dialog>
  )

  return { open, view }
}

/**
 * Which photos widen so the last row is always full. The first photo takes 2 × 2 cells, the rest
 * one cell each: 2 columns on mobile, 4 on desktop.
 */
function tileLayout(i: number, n: number): { cls: string; wideLg: boolean; wideSm: boolean } {
  if (i === 0) return { cls: 'col-span-2 row-span-2', wideLg: true, wideSm: true }
  const wideSm = n % 2 === 0 && i === n - 1
  const lgRem = (n + 3) % 4
  const wideLg = (lgRem === 3 && i === n - 1) || (lgRem === 2 && i >= n - 2)
  const cls = [wideSm ? 'col-span-2' : '', wideLg ? 'lg:col-span-2' : wideSm ? 'lg:col-span-1' : ''].join(' ')
  return { cls, wideLg, wideSm }
}

/** Editorial photo grid; every photo opens the viewer. */
export function PhotoGrid({ items, label, className = '' }: { items: readonly (LightboxItem & { tag?: string })[]; label: string; className?: string }) {
  const { open, view } = useLightbox(items, label)
  return (
    <>
      <ul className={`grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4 ${className}`}>
        {items.map((it, i) => {
          const tile = tileLayout(i, items.length)
          // A wide tile in a one-row-high slot keeps the row height: 8:3 instead of 4:3.
          const wideRow = i > 0 && tile.wideLg ? 'lg:aspect-[8/3]' : ''
          return (
          <li key={it.image} className={tile.cls}>
            <button
              type="button"
              onClick={(e) => open(i, e.currentTarget)}
              className="group relative block h-full w-full overflow-hidden bg-steel text-left"
            >
              <ResponsiveImage
                name={it.image}
                alt=""
                sizes={i === 0 || tile.wideLg ? '(min-width: 1024px) 50vw, 100vw' : tile.wideSm ? '(min-width: 1024px) 25vw, 100vw' : '(min-width: 1024px) 25vw, 50vw'}
                className={`block aspect-[4/3] h-full ${wideRow}`}
                imgClassName="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-oil/90 via-oil/40 to-transparent p-3 pt-10 text-sm text-white sm:p-4">
                <span className="line-clamp-2">
                  {it.tag && <span className="mono mr-2 text-[0.7rem] uppercase tracking-[0.12em] text-ember">{it.tag}</span>}
                  <span className="sr-only">Avaa kuva: </span>
                  {it.caption}
                </span>
                <Expand aria-hidden="true" className="size-4 shrink-0 opacity-70 group-hover:opacity-100" />
              </span>
            </button>
          </li>
          )
        })}
      </ul>
      {view}
    </>
  )
}
