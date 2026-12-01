import { CtaBand } from '../components/Contact'
import { ServiceIndex } from '../components/ServiceIndex'
import { CallButton, Container, InquiryButton, PageHeader, SectionHeading } from '../components/ui'
import { brands } from '../data/company'

export function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Palvelut"
        title="Huolto, korjaus ja varaosat – vesille ja lumelle"
        lead="Perämoottorien ja moottorikelkkojen huollot ja korjaukset, iskunvaimentimet, Rotax E-TEC -avainohjelmoinnit sekä varaosat Hondalle, Suzukille, Yamahalle ja BRP:n kelkoille."
        actions={
          <>
            <InquiryButton location="services_header" />
            <CallButton location="services_header" />
          </>
        }
        image="yamaha-f40-diagnostiikka"
        imageAlt="Yamaha F40 -perämoottori telineessä diagnostiikassa, vieressä diagnostiikkakärry ja tietokone."
        imageCaption="Yamaha F40FET huollossa ja diagnostiikassa"
      />

      <section className="bg-paper py-16 sm:py-24" aria-labelledby="palvelulista">
        <Container>
          <SectionHeading
            id="palvelulista"
            eyebrow="Valitse palvelu"
            title="Mitä koneellesi pitäisi tehdä?"
            intro="Jokaisella palvelulla on oma sivunsa: mitä työhön kuuluu, mitä kannattaa kertoa etukäteen ja – jos hinta on julkaistu – mitä se maksaa."
          />
          <div className="mt-12">
            <ServiceIndex />
          </div>
        </Container>
      </section>

      <section className="bg-paper-2 py-16 sm:py-24" aria-labelledby="merkit">
        <Container>
          <SectionHeading
            id="merkit"
            eyebrow="Merkit"
            title="Merkit, joiden kanssa korjaamo työskentelee"
            intro="Mitä kunkin merkin kanssa tehdään – myynnistä takuuhuoltoihin ja varaosiin. Jos koneesi on jotain muuta merkkiä, kysy."
          />
          <ul className="mt-12 grid gap-px border border-ink/15 bg-ink/15 sm:grid-cols-2 lg:grid-cols-3">
            {brands.map((b) => (
              <li key={b.name} className="bg-paper p-6 sm:p-8" data-reveal="">
                <p className="eyebrow text-[0.7rem] text-ink-soft">{b.area}</p>
                <h3 className="mt-3 text-2xl font-extrabold [font-stretch:115%]">{b.name}</h3>
                <p className="mt-1 font-semibold text-ignition">{b.role}</p>
                <p className="mt-3 text-ink-soft">{b.note}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand
        location="services_closing"
        title="Etkö ole varma, mitä palvelua tarvitset?"
        text="Kerro koneen merkki, malli ja mitä sille on tapahtunut. Korjaamolla mietitään, mitä sille kannattaa tehdä."
      />
    </>
  )
}
