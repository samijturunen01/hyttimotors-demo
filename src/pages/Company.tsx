import { CtaBand } from '../components/Contact'
import { PhotoGrid } from '../components/Lightbox'
import { CallButton, Container, InquiryButton, PageHeader, SectionHeading } from '../components/ui'
import { brands, company } from '../data/company'
import { workshopGallery } from '../data/gallery'

const timeline = [
  { year: String(company.dealerFrom), text: 'Jälleenmyyjäksi: Nordtrack, myöhemmin Bombardier ja BRP.' },
  { year: String(company.registered), text: 'Hyttimotors Ky merkitään kaupparekisteriin Joensuussa.' },
  { year: '2008', text: 'Korjaamon kuvissa kevät­huollon kalustoa ja diagnostiikkalaitteet Yamaha- ja Mercury-moottoreille.' },
  { year: String(company.dealerTo), text: 'BRP-jälleenmyynti päättyy. Varaosavarasto jää asiakkaiden käyttöön.' },
  { year: 'Nyt', text: 'Suzuki Marine -jälleenmyyjä, Honda-perämoottorien takuuhuollot, Yamahan alkuperäiset varaosat ja moottorikelkkojen huolto.' },
]

export function CompanyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Yritys"
        title="Joensuulainen korjaamo – kelkkojen parissa vuodesta 1987"
        lead="Hyttimotors on perämoottorien ja moottorikelkkojen huoltokorjaamo Joensuun Wahlforssinkadulla. Takana 35 vuotta Nordtrackin, Bombardierin ja BRP:n jälleenmyyjänä."
        actions={
          <>
            <InquiryButton location="company_header" />
            <CallButton location="company_header" />
          </>
        }
        image="piha-kevathuolto"
        imageAlt="Veneitä perämoottoreineen Hyttimotorsin korjaamon pihalla aurinkoisena kevätpäivänä, seinässä korjaamon kyltti."
        imageCaption="Korjaamon piha Wahlforssinkadulla, kevät 2008"
      />

      <section className="bg-paper py-16 sm:py-24" aria-labelledby="tarina">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <SectionHeading id="tarina" eyebrow="Tarina" title="Myynnistä huoltoon – sama korjaamo, sama osaaminen" />
            <div className="prose-hm lead mt-8 max-w-[58ch] text-ink-soft" data-reveal="">
              <p>
                Hyttimotors toimi moottorikelkkojen jälleenmyyjänä vuodesta {company.dealerFrom} – ensin Nordtrackin, sitten Bombardierin ja BRP:n. Vuonna {company.dealerTo} jälleenmyyjäkausi päättyi, mutta
                korjaamo ja varaosavarasto jäivät.
              </p>
              <p>
                Nyt korjaamo huoltaa ja korjaa perämoottoreita ja moottorikelkkoja. Hyttimotors on Suzuki Marinen jälleenmyyjä, tekee Honda-perämoottorien takuuhuollot ja toimittaa Yamahan alkuperäisiä
                varaosia – myös kelkkoihin ja mönkijöihin.
              </p>
              <p>Korjaamolla on diagnostiikkalaitteet perämoottorien ohjausyksiköiden lukemiseen sekä oma huoltolaitteisto iskunvaimentimille.</p>
            </div>
          </div>
          <ol className="border-t border-ink/20 lg:mt-24" aria-label="Aikajana">
            {timeline.map((t) => (
              <li key={t.year} className="grid grid-cols-[6rem_1fr] gap-4 border-b border-ink/20 py-5 sm:grid-cols-[8rem_1fr]" data-reveal="">
                <span className="mono tabular text-xl font-medium text-ignition">{t.year}</span>
                <span>{t.text}</span>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="on-dark bg-oil py-16 text-white sm:py-24" aria-labelledby="galleria">
        <Container>
          <SectionHeading
            id="galleria"
            tone="dark"
            eyebrow="Laitteet ja menetelmät"
            title="Korjaamolta"
            intro="Hyttimotorsin omia kuvia huolloista, diagnostiikasta ja korjaamon pihalta. Avaa kuva suuremmaksi."
          />
          <PhotoGrid items={workshopGallery} label="Korjaamon kuvat" className="mt-12" />
        </Container>
      </section>

      <section className="bg-paper-2 py-16 sm:py-24" aria-labelledby="merkit-yritys">
        <Container>
          <SectionHeading id="merkit-yritys" eyebrow="Merkit" title="Kenen kanssa korjaamo työskentelee" />
          <ul className="mt-12 grid gap-px border border-ink/15 bg-ink/15 sm:grid-cols-2 lg:grid-cols-3">
            {brands.map((b) => (
              <li key={b.name} className="bg-paper p-6 sm:p-8" data-reveal="">
                <h3 className="text-2xl font-extrabold [font-stretch:115%]">{b.name}</h3>
                <p className="mt-1 font-semibold text-ignition">{b.role}</p>
                <p className="mt-3 text-ink-soft">{b.note}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-paper py-16 sm:py-20" aria-labelledby="yritystiedot">
        <Container className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
          <h2 id="yritystiedot" className="text-2xl font-bold [font-stretch:108%]">
            Yritystiedot
          </h2>
          <dl className="grid gap-px border border-ink/15 bg-ink/15 sm:grid-cols-2">
            {[
              ['Virallinen nimi', company.legalName],
              ['Y-tunnus', company.businessId],
              ['Yhtiömuoto', 'Kommandiittiyhtiö'],
              ['Kotipaikka', company.city],
              ['Osoite', `${company.street}, ${company.postalCode} ${company.city}`],
              ['Kaupparekisterissä', `vuodesta ${company.registered}`],
            ].map(([k, v]) => (
              <div key={k} className="bg-paper p-5">
                <dt className="eyebrow text-[0.7rem] text-ink-soft">{k}</dt>
                <dd className="mt-1 font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <CtaBand location="company_closing" title="Tule käymään tai soita." text={`Korjaamo on osoitteessa ${company.street}, ${company.postalCode} ${company.city}. Avoinna ${company.hoursShort}.`} />
    </>
  )
}
