import { CtaBand } from '../components/Contact'
import { ListingBrowser } from '../components/Listings'
import { Container, PageHeader } from '../components/ui'
import { listingsByDate } from '../data/listings'

export function ForSalePage() {
  const offers = listingsByDate.filter((l) => l.normalPrice).length
  return (
    <>
      <PageHeader
        eyebrow="Myytävät"
        title="Myytävät osat ja tarjoukset"
        lead="Kelkan- ja perämoottorinosia, peräkoteloita, tarvikkeita ja mönkijävarusteita – osanumerot, sopivuudet ja hinnat suoraan näkyvillä. Useimpia tuotteita on yksi kappale."
        aside={
          <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
            <div>
              <dt className="eyebrow text-[0.7rem] text-chrome">Tuotteita</dt>
              <dd className="mono tabular mt-1 text-3xl font-medium">{listingsByDate.length}</dd>
            </div>
            <div>
              <dt className="eyebrow text-[0.7rem] text-chrome">Alennettuja</dt>
              <dd className="mono tabular mt-1 text-3xl font-medium">{offers}</dd>
            </div>
            <div>
              <dt className="eyebrow text-[0.7rem] text-chrome">Saatavuus</dt>
              <dd className="mt-2 max-w-[22ch] text-sm text-white/80">Kysy saatavuus ennen noutoa.</dd>
            </div>
          </dl>
        }
      />
      <section className="bg-paper py-12 sm:py-16" aria-label="Tuotelistaus">
        <Container>
          <ListingBrowser />
        </Container>
      </section>
      <CtaBand
        location="forsale_closing"
        topic="varaosa"
        title="Etkö löytänyt etsimääsi?"
        text="Listalla on vain osa varastosta. Kysy osanumerolla tai kerro koneen merkki, malli ja vuosimalli."
      />
    </>
  )
}
