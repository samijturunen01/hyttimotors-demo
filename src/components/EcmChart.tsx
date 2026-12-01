import { useRef } from 'react'
import { useGsapEffect } from '../core/motion/gsap'
import { ecmReadout } from '../data/gallery'

const fmt = (n: number, digits = 1) => n.toLocaleString('fi-FI', { minimumFractionDigits: digits, maximumFractionDigits: digits })

/**
 * "Moottorin muisti" – the engine-hours-by-rpm read-out from the workshop's own diagnostic photo,
 * rendered as a real table with bar marks (screen readers get the table, sighted readers the
 * shape). Single series: no legend; the dominant band is emphasised and labelled in text.
 */
export function EcmChart() {
  const ref = useRef<HTMLTableElement>(null)
  const max = Math.max(...ecmReadout.bands.map((b) => b.hours))
  const sum = ecmReadout.bands.reduce((s, b) => s + b.hours, 0)

  useGsapEffect(
    ({ gsap }) => {
      gsap.from('.ecm-bar', {
        scaleX: 0,
        duration: 1.1,
        ease: 'power3.out',
        stagger: 0.07,
        scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true },
      })
    },
    [],
    ref,
  )

  return (
    <div className="border border-white/10 bg-graphite p-5 sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-white/10 pb-4">
        <p className="mono text-sm text-chrome">ECM No. {ecmReadout.ecmNo}</p>
        <p className="mono text-sm text-white">
          Yhteensä <span className="tabular text-lg font-medium">{ecmReadout.totalHours} h</span>
        </p>
      </div>
      <table ref={ref} className="mt-4 w-full border-separate border-spacing-y-1.5 text-left">
        <caption className="sr-only">Moottorin käyttötunnit kierrosalueittain, yhteensä {ecmReadout.totalHours} tuntia</caption>
        <thead>
          <tr className="mono text-xs uppercase tracking-[0.12em] text-chrome">
            <th scope="col" className="w-[30%] pb-2 font-medium">
              r/min
            </th>
            <th scope="col" className="pb-2 font-medium">
              <span className="sr-only">Osuus, pylväs</span>
            </th>
            <th scope="col" className="w-[17%] pb-2 text-right font-medium">
              Tunnit
            </th>
            <th scope="col" className="w-[13%] pb-2 text-right font-medium">
              Osuus
            </th>
          </tr>
        </thead>
        <tbody className="mono tabular text-sm sm:text-[0.95rem]">
          {ecmReadout.bands.map((b, i) => {
            const share = (b.hours / sum) * 100
            const lead = i === 0
            return (
              <tr key={b.range} className="group">
                <th scope="row" className={`py-1 pr-3 font-medium ${lead ? 'text-white' : 'text-chrome'}`}>
                  {b.range}
                </th>
                <td className="py-1" aria-hidden="true">
                  <div className="relative h-4 rounded-r-[4px] bg-white/[0.04]">
                    {b.hours > 0 && (
                      <div
                        className={`ecm-bar absolute inset-y-0 left-0 rounded-r-[4px] transition-[filter] group-hover:brightness-125 ${lead ? 'bg-spark' : 'bg-[#8a8d93]'}`}
                        style={{ width: `max(3px, ${(b.hours / max) * 100}%)` }}
                      />
                    )}
                  </div>
                </td>
                <td className={`py-1 text-right ${lead ? 'text-white' : 'text-white/80'}`}>{fmt(b.hours)}</td>
                <td className={`py-1 text-right ${lead ? 'font-medium text-white' : 'text-chrome'}`}>{fmt(share, 0)} %</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
