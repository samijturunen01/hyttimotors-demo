import { Link } from 'react-router'
import { CtaBand } from '../components/Contact'
import { Faq } from '../components/Faq'
import { PhotoGrid } from '../components/Lightbox'
import { ContactChecklist, RelatedServices, WorkList } from '../components/sections'
import { CallButton, Container, InquiryButton, PageHeader, SectionHeading } from '../components/ui'
import { workshopGallery } from '../data/gallery'
import { faqs } from '../data/services'

const photos = ['yamaha-f80-diagnostiikka', 'honda-bf35-jakohihna', 'mercury-115-ecm-raportti', 'honda-bf75d-luovutus', 'ecm-vikahistoria', 'piha-kevathuolto', 'ecm-monitori', 'yamaha-f40-diagnostiikka']
const gallery = photos.map((name) => workshopGallery.find((p) => p.image === name)!)

export function OutboardsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Perämoottorit"
        title="Perämoottorin huolto ja korjaus Joensuussa"
        lead="Honda-, Suzuki-, Yamaha- ja Mercury-perämoottorien kausihuollot, vianhaku, korjaukset sekä uusien moottorien asennukset ja luovutushuollot. Ohjausyksikön tiedot luetaan diagnostiikkalaitteella."
        actions={
          <>
            <InquiryButton topic="peramoottori" location="outboards_header" />
            <CallButton location="outboards_header" />
          </>
        }
        image="piha-kevathuolto"
        imageAlt="Veneitä Mercury- ja Yamaha-perämoottoreineen Hyttimotorsin korjaamon pihalla kevät­huollossa."
        imageCaption="Kalustoa kevät­huollossa korjaamon pihalla"
      />

      <section className="bg-paper py-16 sm:py-24" aria-labelledby="tyot">
        <Container>
          <SectionHeading
            id="tyot"
            eyebrow="Mitä teemme"
            title="Huollosta asennukseen – ja varaosat samasta paikasta"
            intro="Korjaamon omista kuvista näkee, millaisia töitä perämoottoreille tehdään: kausihuoltoja, vianhakua diagnostiikkalaitteilla, hihnanvaihtoja ja uusien moottorien käyttöönottoja."
          />
          <div className="mt-12">
            <WorkList
              items={[
                {
                  title: 'Kausihuolto',
                  text: 'Kevään tai syksyn huolto – esimerkiksi Yamaha F80BET:n kausihuoltoon kuuluu moottorin ohjausyksikön tietojen tarkistus.',
                },
                {
                  title: 'Vianhaku ja ECM-diagnostiikka',
                  text: 'Yamahan diagnostiikkajärjestelmällä ja Mercuryn ECM-tiedoista nähdään vikahistoria, käyttötunnit kierrosalueittain ja anturiarvot. Mercuryn ECM-raportin saa tarvittaessa tulostettuna.',
                },
                {
                  title: 'Korjaukset',
                  text: 'Esimerkiksi jakopään hihnan vaihto – kuvissa vuoden 1993 Honda BF35 hihnanvaihdossa.',
                },
                {
                  title: 'Asennus ja luovutushuolto',
                  text: 'Uuden moottorin asennus veneeseen ja luovutushuolto ennen käyttöönottoa, myös ammattikäyttöön lähteviin veneisiin.',
                },
                {
                  title: 'Honda-takuuhuollot',
                  text: 'Honda-perämoottorien takuuhuollot sekä Hondan varaosat ja tarvikkeet.',
                },
                {
                  title: 'Varaosat ja perät',
                  text: (
                    <>
                      Hondan, Suzukin ja Yamahan osat. Myynnissä myös peräkoteloita ja täydellisiä periä –{' '}
                      <Link to="/myytavat" className="font-semibold text-ink underline decoration-ignition underline-offset-4">
                        katso myytävät
                      </Link>
                      .
                    </>
                  ),
                },
              ]}
            />
          </div>
        </Container>
      </section>

      <section className="on-dark bg-oil py-16 text-white sm:py-24" aria-labelledby="kuvat">
        <Container>
          <SectionHeading id="kuvat" tone="dark" eyebrow="Korjaamolta" title="Kuvia perämoottorien huolloista" intro="Kaikki kuvat ovat Hyttimotorsin omasta korjaamosta. Avaa kuva suuremmaksi." />
          <PhotoGrid items={gallery} label="Perämoottorien huoltokuvat" className="mt-12" />
        </Container>
      </section>

      <section className="bg-paper py-16 sm:py-24" aria-labelledby="ennen">
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <SectionHeading id="ennen" eyebrow="Ennen yhteydenottoa" title="Näillä tiedoilla pääsee nopeimmin alkuun" />
            <div className="mt-8">
              <ContactChecklist
                topic="peramoottori"
                location="outboards_checklist"
                items={['Moottorin merkki, malli ja hevosvoimat', 'Vuosimalli ja sarjanumero, jos ne ovat käsillä', 'Kausihuolto vai korjaus – ja miten vika ilmenee', 'Käyttötunnit, jos tiedät ne']}
              />
            </div>
          </div>
          <div data-reveal="">
            <h2 className="text-2xl font-bold [font-stretch:108%]">Usein kysyttyä</h2>
            <div className="mt-6">
              <Faq items={[faqs.general[0], faqs.general[5], faqs.general[4]]} />
            </div>
          </div>
        </Container>
      </section>

      <RelatedServices current="service-outboards" />
      <CtaBand
        location="outboards_closing"
        topic="peramoottori"
        title="Perämoottori huoltoon ennen vesillelaskua?"
        text="Jätä huoltopyyntö tai soita – kerro moottorin merkki, malli ja vuosimalli, niin asia etenee nopeasti."
      />
    </>
  )
}
