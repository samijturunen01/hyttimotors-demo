import { CtaBand } from '../components/Contact'
import { Faq } from '../components/Faq'
import { useLightbox } from '../components/Lightbox'
import { ListingCard } from '../components/Listings'
import { Checklist, ContactChecklist, PricePanel, RelatedServices } from '../components/sections'
import { CallButton, Container, InquiryButton, PageHeader, SectionHeading } from '../components/ui'
import { listings } from '../data/listings'
import { faqs } from '../data/services'

export function ShocksPage() {
  const example = listings.find((l) => l.id === '4aa04a91')!
  const { open, view } = useLightbox([{ image: example.image, alt: example.title, caption: `${example.title} – ${example.price}` }], 'Tuotekuva')
  return (
    <>
      <PageHeader
        eyebrow="Iskunvaimentimet"
        title="Iskunvaimentimien huolto, säätö ja korjaus"
        lead="Iskunvaimentimet huolletaan, säädetään ja korjataan korjaamon omalla huoltolaitteistolla Joensuussa. Hinta alkaen 50 € kappaleelta."
        actions={
          <>
            <InquiryButton topic="iskunvaimennin" location="shocks_header" />
            <CallButton location="shocks_header" />
          </>
        }
        image="iskunvaimennin-huoltolaite"
        imageAlt="Iskunvaimentimia, työkaluja ja iskunvaimentimien huoltolaitteisto korjaamon työpöydällä."
        imageCaption="Korjaamon iskunvaimentimien huoltopiste"
      />

      <section className="bg-paper py-16 sm:py-24" aria-labelledby="vaimennin">
        <Container className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <SectionHeading
              id="vaimennin"
              eyebrow="Miksi huoltaa"
              title="Vaimennin kuluu, vaikka sitä ei näe."
              intro="Iskunvaimentimen öljy ja tiivisteet kuluvat käytössä. Huollettu ja oikein säädetty vaimennin pitää ajotuntuman sellaisena kuin sen pitää olla."
            />
            <div className="mt-10 grid gap-10 sm:grid-cols-2" data-reveal="">
              <div>
                <h3 className="text-xl font-bold [font-stretch:106%]">Tyypillisiä merkkejä</h3>
                <Checklist className="mt-4 text-ink-soft" items={['Jousitus pomppii tai pohjaa entistä helpommin', 'Vaimentimen pinnassa on öljyä', 'Ajotuntuma on muuttunut']} />
              </div>
              <div>
                <h3 className="text-xl font-bold [font-stretch:106%]">Mitä tehdään</h3>
                <Checklist className="mt-4 text-ink-soft" items={['Huolto', 'Säätö', 'Korjaus']} />
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <PricePanel
              label="Hinta"
              price="alkaen 50 € / kpl"
              lines={['Iskunvaimentimien huollot', 'Säädöt', 'Korjaukset']}
              note="Tarkka hinta riippuu vaimentimesta ja työn laajuudesta – kysy arvio omalle vaimentimellesi."
            />
          </div>
        </Container>
      </section>

      <section className="bg-paper-2 py-16 sm:py-24" aria-labelledby="esimerkki">
        <Container className="grid gap-12 lg:grid-cols-[1fr_22rem] lg:items-center lg:gap-20">
          <SectionHeading
            id="esimerkki"
            eyebrow="Esimerkki"
            title="Huollettu lisäsäiliöllinen takaiskunvaimennin"
            intro="Ski-Doon lisäsäiliöllinen takaiskunvaimennin on huollettu korjaamolla ja nyt myynnissä. Uutena sen ohjevähittäishinta oli 680 €."
          />
          <div data-reveal="">
            <ListingCard listing={example} onZoom={(el) => open(0, el)} />
            {view}
          </div>
        </Container>
      </section>

      <section className="bg-paper py-16 sm:py-24" aria-labelledby="vaimennin-ennen">
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <SectionHeading id="vaimennin-ennen" eyebrow="Ennen yhteydenottoa" title="Kerro vaimentimesta nämä" />
            <div className="mt-8">
              <ContactChecklist
                topic="iskunvaimennin"
                location="shocks_checklist"
                items={['Ajoneuvon merkki, malli ja vuosimalli', 'Vaimentimen paikka, esimerkiksi telasto taka', 'Vaimentimen merkki tai osanumero, jos se on tiedossa', 'Huolto, säätö vai korjaus']}
              />
            </div>
          </div>
          <div data-reveal="">
            <h2 className="text-2xl font-bold [font-stretch:108%]">Usein kysyttyä</h2>
            <div className="mt-6">
              <Faq items={[faqs.general[3], faqs.general[4]]} />
            </div>
          </div>
        </Container>
      </section>

      <RelatedServices current="service-shocks" />
      <CtaBand location="shocks_closing" topic="iskunvaimennin" title="Vaimennin huoltoon?" text="Jätä huoltopyyntö tai soita – kerro ajoneuvo ja vaimennin, niin saat hinta-arvion." />
    </>
  )
}
