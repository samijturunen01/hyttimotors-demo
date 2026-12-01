import { ArrowUpRight, FileText, Mail, Phone } from 'lucide-react'
import { CtaBand } from '../components/Contact'
import { Container, InquiryButton, PageHeader, SectionHeading, TextLink } from '../components/ui'
import { EmailLink, ExternalLink, PhoneLink } from '../core/media/links'
import { company } from '../data/company'
import { listingsByDate } from '../data/listings'

const sources = [
  {
    brand: 'Honda',
    title: 'Honda-perämoottorit',
    text: 'Varaosat ja tarvikkeet Honda-perämoottoreihin. Korjaamo tekee Honda-perämoottorien takuuhuollot.',
  },
  {
    brand: 'Suzuki',
    title: 'Suzuki-perämoottorit',
    text: 'Hyttimotors on Suzuki Marinen jälleenmyyjä. Kysy osia ja tarvikkeita Suzuki-perämoottoreihin.',
  },
  {
    brand: 'Yamaha',
    title: 'Yamahan alkuperäiset varaosat',
    text: 'Alkuperäiset varaosat perämoottoreihin – ja myös Yamahan moottorikelkkoihin ja mönkijöihin. Osanumeron voi etsiä Yamahan varaosakuvastosta.',
    link: { href: 'https://www.yamaha-motor.eu/fi/fi/services/parts-catalogue/', label: 'Yamahan varaosakuvasto' },
  },
  {
    brand: 'BRP',
    title: 'Lynx, Ski-Doo, Can-Am ja Sea-Doo',
    text: 'Jälleenmyyjävuosilta 1987–2022 varastossa kulutusosia – esimerkiksi Totaltek-ohjureita, liukukiskoja, heloja ja sytytystulppia – sekä osia, joita ei enää myydä BRP:n kautta.',
  },
  {
    brand: 'Iron Baltic',
    title: 'Mönkijöiden lisävarusteet',
    text: 'Iron Baltic -puskulevyt, kulmalevyt ja vinssiliinat mönkijöihin. Kysy tarjous.',
    link: { href: 'https://ironbaltic.com/fi/tuotteet', label: 'Iron Balticin tuotteet' },
  },
]

export function PartsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Varaosat"
        title="Varaosat ja tarvikkeet – kysy osanumerolla"
        lead="Honda- ja Suzuki-perämoottorien osat, Yamahan alkuperäiset varaosat myös kelkkoihin ja mönkijöihin, sekä BRP:n Lynx- ja Ski-Doo-osia varastosta."
        actions={
          <>
            <InquiryButton topic="varaosa" location="parts_header">
              Kysy varaosaa
            </InquiryButton>
          </>
        }
        aside={
          <dl className="mt-10 grid max-w-xl gap-px bg-white/10 sm:grid-cols-3">
            {[
              ['Osanumero', 'nopein tapa'],
              ['Merkki & malli', 'jos numero puuttuu'],
              ['Vuosimalli', 'ja sarjanumero'],
            ].map(([k, v]) => (
              <div key={k} className="bg-oil p-4">
                <dt className="font-bold">{k}</dt>
                <dd className="text-sm text-chrome">{v}</dd>
              </div>
            ))}
          </dl>
        }
      />

      <section className="bg-paper py-16 sm:py-24" aria-labelledby="kysy">
        <Container>
          <SectionHeading
            id="kysy"
            eyebrow="Näin kysyt osaa"
            title="Kolme tapaa – valitse nopein sinulle"
            intro="Kerro osanumero, tai jos sitä ei ole, koneen merkki, malli, vuosimalli ja sarjanumero. Silloin oikea osa löytyy varmimmin."
          />
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            <li className="flex flex-col border border-ink/15 bg-white p-6 sm:p-8" data-reveal="">
              <Phone aria-hidden="true" className="size-6 text-ignition" />
              <h3 className="mt-5 text-xl font-bold [font-stretch:106%]">Soita</h3>
              <p className="mt-2 flex-1 text-ink-soft">Arkisin klo 8–16. Pidä osanumero tai koneen tiedot käsillä.</p>
              <PhoneLink phone={company.phone} location="parts" className="mono tabular mt-5 text-2xl font-medium underline decoration-ignition underline-offset-4" />
            </li>
            <li className="flex flex-col border border-ink/15 bg-white p-6 sm:p-8" data-reveal="">
              <Mail aria-hidden="true" className="size-6 text-ignition" />
              <h3 className="mt-5 text-xl font-bold [font-stretch:106%]">Lähetä sähköpostia</h3>
              <p className="mt-2 flex-1 text-ink-soft">Laita koneen tiedot ja osanumero viestiin – kuva vanhasta osasta auttaa.</p>
              <EmailLink email={company.email} location="parts" className="mt-5 break-all text-lg font-semibold underline decoration-ignition underline-offset-4" />
            </li>
            <li className="flex flex-col border border-ink/15 bg-white p-6 sm:p-8" data-reveal="">
              <FileText aria-hidden="true" className="size-6 text-ignition" />
              <h3 className="mt-5 text-xl font-bold [font-stretch:106%]">Täytä lomake</h3>
              <p className="mt-2 flex-1 text-ink-soft">Valitse aiheeksi varaosa ja kirjoita osanumero tai koneen tiedot.</p>
              <InquiryButton topic="varaosa" location="parts_card" className="mt-5 self-start">
                Varaosakysely
              </InquiryButton>
            </li>
          </ul>
        </Container>
      </section>

      <section className="bg-paper-2 py-16 sm:py-24" aria-labelledby="mista">
        <Container>
          <SectionHeading id="mista" eyebrow="Merkit" title="Mistä osia saa" />
          <ul className="mt-12 border-t border-ink/20">
            {sources.map((s) => (
              <li key={s.brand} className="grid gap-3 border-b border-ink/20 py-7 md:grid-cols-[14rem_1fr_auto] md:items-baseline md:gap-10" data-reveal="">
                <p className="text-3xl font-extrabold [font-stretch:118%]">{s.brand}</p>
                <div>
                  <h3 className="text-lg font-bold">{s.title}</h3>
                  <p className="mt-1 max-w-[62ch] text-ink-soft">{s.text}</p>
                </div>
                {s.link ? (
                  <ExternalLink href={s.link.href} className="link-arrow whitespace-nowrap">
                    {s.link.label} <ArrowUpRight aria-hidden="true" className="size-4" />
                  </ExternalLink>
                ) : (
                  <span />
                )}
              </li>
            ))}
          </ul>

          <div className="on-dark mt-12 grid gap-6 bg-oil p-6 text-white sm:p-10 lg:grid-cols-[1.3fr_1fr] lg:items-center" data-reveal="">
            <div>
              <p className="eyebrow text-spark">Jälleenmyyjille ja harrastajille</p>
              <h3 className="mt-3 text-2xl font-bold [font-stretch:108%] sm:text-3xl">Myynnissä myös koko BRP-varasto</h3>
              <p className="mt-3 max-w-[58ch] text-white/80">
                Jälleenmyyjävuosien varaston voi ostaa myös kokonaisuutena. Inventaarioarvo huhtikuussa 2022 oli ohjevähittäishinnoin noin 62 000 € (sis. alv). Kysy lisää.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <InquiryButton topic="varaosa" product="Koko BRP-varasto" location="parts_brp_stock">
                Kysy varastosta
              </InquiryButton>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-paper py-14 sm:py-20" aria-labelledby="myynnissa">
        <Container className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 id="myynnissa" className="text-2xl font-bold [font-stretch:108%]">
              {listingsByDate.length} osaa ja tuotetta myynnissä nyt
            </h2>
            <p className="mt-2 text-ink-soft">Peräkotelot, kelkanosat, tarvikkeet ja mönkijävarusteet osanumeroineen ja hintoineen.</p>
          </div>
          <TextLink to="/myytavat" className="shrink-0">
            Selaa myytäviä
          </TextLink>
        </Container>
      </section>

      <CtaBand
        location="parts_closing"
        topic="varaosa"
        title="Etsitkö tiettyä osaa?"
        text="Lähetä osanumero tai koneen tiedot – myös silloin, kun osaa ei löydy myytävien listalta."
      />
    </>
  )
}
