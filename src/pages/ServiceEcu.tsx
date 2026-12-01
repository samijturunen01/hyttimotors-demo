import { CtaBand } from '../components/Contact'
import { Faq } from '../components/Faq'
import { PricePanel, RelatedServices } from '../components/sections'
import { CallButton, Container, InquiryButton, PageHeader, SectionHeading } from '../components/ui'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { company } from '../data/company'
import { faqs } from '../data/services'

const steps = [
  { title: 'Ota yhteyttä', text: 'Kerro kelkan merkki, malli ja vuosimalli. Avain on mallikohtainen, joten oikea avain selviää näistä tiedoista.' },
  { title: 'Lähetä ECU', text: `Irrota ohjausyksikkö ja lähetä se osoitteeseen ${company.legalName}, ${company.street}, ${company.postalCode} ${company.city}.` },
  { title: 'Ohjelmointi', text: 'Korjaamolla ECU:hun ohjelmoidaan uusi avain.' },
  { title: 'Takaisin sinulle', text: 'Saat ECU:n ja uuden avaimen takaisin. Tarvittavat lähetyskulut lisätään hintaan.' },
]

export function EcuPage() {
  return (
    <>
      <PageHeader
        eyebrow="Rotax E-TEC"
        title="Rotax E-TEC -ECU:n avainohjelmointi postitse"
        lead="Uusi avain irralliseen Rotax 600/800 E-TEC -ohjausyksikköön. Lähetä ECU korjaamolle – koko kelkkaa ei tarvitse tuoda Joensuuhun."
        actions={
          <>
            <InquiryButton topic="ecu" location="ecu_header" />
            <CallButton location="ecu_header" />
          </>
        }
        aside={
          <div className="mt-10 flex max-w-md items-center gap-4 border border-white/15 p-3">
            <ResponsiveImage name="rotax-ecu" alt="Rotax E-TEC -moottorinohjausyksikkö ja johtosarjan liittimiä pöydällä." sizes="130px" className="block w-32 shrink-0" imgClassName="w-full" />
            <p className="text-sm text-white/80">Ohjausyksikkö lähetetään irrallisena. Ohjelmointi 80 € + mallikohtaisen avaimen hinta + lähetyskulut.</p>
          </div>
        }
      />

      <section className="bg-paper py-16 sm:py-24" aria-labelledby="miten">
        <Container className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <div>
            <SectionHeading
              id="miten"
              eyebrow="Näin se toimii"
              title="Neljä vaihetta, kelkka voi jäädä kotiin"
              intro="Palvelu sopii Ski-Doo- ja Lynx-kelkkoihin, joissa on Rotax 600 tai 800 E-TEC -moottori – esimerkiksi kun ohjausyksikkö vaihdetaan tai avain puuttuu."
            />
            <ol className="mt-12 border-t border-ink/20">
              {steps.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[3.5rem_1fr] gap-4 border-b border-ink/20 py-6" data-reveal="">
                  <span aria-hidden="true" className="mono grid size-11 place-items-center rounded-full bg-oil text-sm text-white">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold [font-stretch:106%]">{s.title}</h3>
                    <p className="mt-1.5 text-ink-soft">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="space-y-6 lg:pt-28">
            <PricePanel
              label="Hinta"
              price="80 €"
              lines={['Ohjelmointi 80,00 €', '+ mallikohtaisen avaimen hinta', '+ tarvittavat lähetyskulut']}
              note="Kysy avaimen hinta omalle mallillesi ennen lähettämistä."
            />
            <div className="bg-white p-6" data-reveal="">
              <p className="font-bold">Lähetysosoite</p>
              <address className="mt-2 not-italic text-ink-soft">
                {company.legalName}
                <br />
                {company.street}
                <br />
                {company.postalCode} {company.city}
              </address>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-paper-2 py-16 sm:py-24" aria-labelledby="ecu-faq">
        <Container className="max-w-4xl">
          <h2 id="ecu-faq" className="text-2xl font-bold [font-stretch:108%]">
            Usein kysyttyä
          </h2>
          <div className="mt-6">
            <Faq items={[faqs.general[2], faqs.general[1], faqs.general[4]]} />
          </div>
        </Container>
      </section>

      <RelatedServices current="service-ecu" />
      <CtaBand
        location="ecu_closing"
        topic="ecu"
        title="Kysy avaimen hinta omalle kelkallesi."
        text="Kerro kelkan merkki, malli ja vuosimalli – sen jälkeen ECU:n voi lähettää korjaamolle."
      />
    </>
  )
}
