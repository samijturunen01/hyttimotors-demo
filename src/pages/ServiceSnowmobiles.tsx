import { CtaBand } from '../components/Contact'
import { Faq } from '../components/Faq'
import { useLightbox } from '../components/Lightbox'
import { ListingCard } from '../components/Listings'
import { ContactChecklist, RelatedServices, WorkList } from '../components/sections'
import { CallButton, Container, InquiryButton, PageHeader, SectionHeading, TextLink } from '../components/ui'
import { ExternalLink } from '../core/media/links'
import { company } from '../data/company'
import { snowmobileStock } from '../data/gallery'
import { listingsByDate } from '../data/listings'
import { faqs } from '../data/services'

export function SnowmobilesPage() {
  const sledParts = listingsByDate.filter((l) => l.category === 'kelkat').slice(0, 4)
  const { open, view } = useLightbox(
    sledParts.map((l) => ({ image: l.image, alt: l.title, caption: `${l.title} – ${l.price}` })),
    'Tuotekuva',
  )
  return (
    <>
      <PageHeader
        eyebrow="Moottorikelkat"
        title="Moottorikelkan huolto ja varaosat Joensuussa"
        lead={`Korjaamolta, joka toimi Nordtrackin, Bombardierin ja BRP:n jälleenmyyjänä vuosina ${company.dealerFrom}–${company.dealerTo}: kelkkojen huolto ja korjaus, iskunvaimentimet, Rotax E-TEC -avaimet ja varaosat – myös sellaiset, joita ei enää toimiteta BRP:n kautta.`}
        actions={
          <>
            <InquiryButton topic="moottorikelkka" location="sleds_header" />
            <CallButton location="sleds_header" />
          </>
        }
        image={snowmobileStock.image}
        imageAlt={snowmobileStock.alt}
        imageClassName="object-left"
        imageCaption={
          <>
            Kuvituskuva:{' '}
            <ExternalLink href={snowmobileStock.sourceUrl} className="underline underline-offset-2 hover:text-white">
              Manfred Werner
            </ExternalLink>
            ,{' '}
            <ExternalLink href={snowmobileStock.licenseUrl} className="underline underline-offset-2 hover:text-white">
              CC BY-SA 3.0
            </ExternalLink>
          </>
        }
      />

      <section className="bg-paper py-16 sm:py-24" aria-labelledby="kelkkatyot">
        <Container>
          <SectionHeading
            id="kelkkatyot"
            eyebrow="Mitä teemme"
            title="35 vuotta kelkkojen parissa näkyy varastossa ja työssä"
            intro="Lynx ja Ski-Doo ovat korjaamolle erityisen tuttuja pitkän jälleenmyyjähistorian ansiosta. Muiden merkkien osalta kysy."
          />
          <div className="mt-12">
            <WorkList
              items={[
                { title: 'Huolto ja korjaus', text: 'Moottorikelkkojen huollot ja korjaukset Joensuussa. Kerro kelkan merkki, malli ja vuosimalli, niin tiedetään heti, mistä on kyse.' },
                {
                  title: 'Iskunvaimentimet',
                  text: (
                    <>
                      Huollot, säädöt ja korjaukset alkaen 50 € / kpl. <TextLink to="/palvelut/iskunvaimentimet">Iskunvaimentimien huolto</TextLink>
                    </>
                  ),
                },
                {
                  title: 'Rotax E-TEC -avaimet',
                  text: (
                    <>
                      Uusi avain irralliseen 600/800 E-TEC -ohjausyksikköön, myös postitse. <TextLink to="/palvelut/ecu-avainohjelmointi">ECU-avainohjelmointi</TextLink>
                    </>
                  ),
                },
                {
                  title: 'BRP-osat varastosta',
                  text: 'Jälleenmyyjävuosina varastoon on kertynyt kulutusosia – esimerkiksi Totaltek-ohjureita, liukukiskoja, heloja ja sytytystulppia – sekä osia, joita ei enää myydä BRP:n kautta. Lynx, Ski-Doo, Can-Am ja Sea-Doo.',
                },
                { title: 'Yamahan alkuperäiset varaosat', text: 'Yamahan alkuperäiset varaosat myös moottorikelkkoihin ja mönkijöihin. Kysy osanumerolla tai koneen tiedoilla.' },
                { title: 'Sno-X- ja tarvikeosat', text: 'Myynnissä Sno-X-osia muun muassa Arctic Catiin, Polarikseen ja Yamahaan – ohjureita, starttimoottoreita ja iskunvaimentimia.' },
              ]}
            />
          </div>
        </Container>
      </section>

      <section className="bg-paper-2 py-16 sm:py-24" aria-labelledby="kelkkaosat">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading id="kelkkaosat" eyebrow="Myytävät" title="Kelkanosia nyt myynnissä" intro="Osanumerot, sopivuudet ja hinnat näkyvät suoraan – kysy saatavuus ennen noutoa." />
            <TextLink to="/myytavat" className="shrink-0">
              Kaikki myytävät
            </TextLink>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {sledParts.map((l, i) => (
              <li key={l.id} data-reveal="">
                <ListingCard listing={l} onZoom={(el) => open(i, el)} />
              </li>
            ))}
          </ul>
          {view}
        </Container>
      </section>

      <section className="bg-paper py-16 sm:py-24" aria-labelledby="kelkka-ennen">
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <SectionHeading id="kelkka-ennen" eyebrow="Ennen yhteydenottoa" title="Kerro kelkasta nämä" />
            <div className="mt-8">
              <ContactChecklist
                topic="moottorikelkka"
                location="sleds_checklist"
                items={['Merkki, malli ja vuosimalli', 'Moottori, esimerkiksi Rotax 600 E-TEC', 'Mitä haluat tehtävän tai miten vika ilmenee', 'Varaosissa osanumero, jos se on tiedossa']}
              />
            </div>
          </div>
          <div data-reveal="">
            <h2 className="text-2xl font-bold [font-stretch:108%]">Usein kysyttyä</h2>
            <div className="mt-6">
              <Faq items={[faqs.general[1], faqs.general[2], faqs.general[3]]} />
            </div>
          </div>
        </Container>
      </section>

      <RelatedServices current="service-snowmobiles" />
      <CtaBand
        location="sleds_closing"
        topic="moottorikelkka"
        title="Kelkka kuntoon ennen ensilunta?"
        text="Jätä huoltopyyntö tai soita. Kerro kelkan malli ja vuosimalli – ja mitä sille pitäisi tehdä."
      />
    </>
  )
}
