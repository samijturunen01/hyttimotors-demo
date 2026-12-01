import { Plus } from 'lucide-react'

/** FAQ accordion on native <details>: keyboard and screen-reader friendly without scripts. */
export function Faq({ items, tone = 'light' }: { items: ReadonlyArray<{ question: string; answer: string }>; tone?: 'light' | 'dark' }) {
  const border = tone === 'dark' ? 'border-white/15' : 'border-ink/15'
  return (
    <div className={`faq border-t ${border}`}>
      {items.map((f) => (
        <details key={f.question} className={`group border-b ${border}`}>
          <summary className="flex min-h-14 items-center justify-between gap-6 py-5 text-left text-lg font-bold [font-stretch:104%]">
            {f.question}
            <span
              aria-hidden="true"
              className={`faq-icon grid size-9 shrink-0 place-items-center rounded-full border ${tone === 'dark' ? 'border-white/25' : 'border-ink/25'} group-open:border-ignition group-open:bg-ignition group-open:text-white`}
            >
              <Plus className="size-4" strokeWidth={2.5} />
            </span>
          </summary>
          <p className={`max-w-[62ch] pb-6 pr-12 ${tone === 'dark' ? 'text-white/75' : 'text-ink-soft'}`}>{f.answer}</p>
        </details>
      ))}
    </div>
  )
}
