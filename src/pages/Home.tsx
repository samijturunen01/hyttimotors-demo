import { ArrowRight, Check } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { Logo } from '../components/brand/Logo'
import { CtaBand } from '../components/Contact'
import { EcmChart } from '../components/EcmChart'
import { Faq } from '../components/Faq'
import { ListingCard } from '../components/Listings'
import { useLightbox } from '../components/Lightbox'
import { ServiceIndex } from '../components/ServiceIndex'
import { CallButton, Container, Eyebrow, InquiryButton, SectionHeading, TextLink } from '../components/ui'
import { track } from '../core/analytics'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { company } from '../data/company'
import { listingsByDate } from '../data/listings'
import { snowmobileStock } from '../data/gallery'
import { faqs } from '../data/services'
import { setHeroLogoVisible } from '../lib/heroLogo'

function Hero() {
  const logo = useRef<HTMLDivElement>(null)

  // The small header logo appears only once this large logo has scrolled away.
  useEffect(() => {
    const el = logo.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([entry]) => setHeroLogoVisible(entry.isIntersecting), { rootMargin: '-76px 0px 0px 0px' })
    io.observe(el)
    return () => {
      io.disconnect()
      setHeroLogoVisible(true)
    }
  }, [])

  return (
    <section className="on-dark relative overflow-hidden bg-oil text-white" aria-labelledby="hero-title">
      <div className="grid lg:min-h-[min(calc(100svh-76px),880px)] lg:grid-cols-2">
        <div className="cq relative z-10 flex flex-col justify-center px-4 pb-10 pt-7 sm:px-6 sm:pt-10 lg:py-14 lg:pl-[max(2.5rem,calc((100vw-1360px)/2+2.5rem))] lg:pr-12">
          <div ref={logo} className="hero-logo w-[min(100%,500px)]">
            <Logo className="h-auto w-full overflow-visible" />
          </div>
          <Eyebrow className="mt-8 text-spark sm:mt-10">Huoltokorjaamo · Joensuu</Eyebrow>
          <h1 id="hero-title" className="display display-xl mt-4">
            Perämoottorien ja moottorikelkkojen huolto Joensuussa
          </h1>
          <p className="lead mt-5 max-w-[52ch] text-white/80">
            Kausihuollot, vianhaku diagnostiikalla, korjaukset ja varaosat Honda-, Suzuki- ja Yamaha-perämoottoreille sekä moottorikelkoille. Korjaamo Wahlforssinkadulla, avoinna <span className="whitespace-nowrap">{company.hoursShort}</span>.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <InquiryButton location="hero" />
            <CallButton location="hero" />
          </div>
          <ul className="mt-10 grid gap-x-8 gap-y-4 border-t border-white/10 pt-6 text-[0.95rem] text-white/75 sm:grid-cols-3">
            {[
              ['Suzuki Marine', 'jälleenmyyjä'],
              ['Honda-perämoottorit', 'takuuhuollot ja osat'],
              ['35 vuotta', `kelkkojen jälleenmyyjänä ${company.dealerFrom}–${company.dealerTo}`],
            ].map(([title, text]) => (
              <li key={title} className="flex gap-2.5">
                <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-spark" strokeWidth={3} />
                <span>
                  <strong className="block font-semibold text-white">{title}</strong>
                  {text}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <figure className="relative min-h-[300px] sm:min-h-[420px] lg:min-h-0">
          <ResponsiveImage
            name="hero-mercury-diagnostiikka"
            alt="Mercury-perämoottori kansi auki Hyttimotorsin korjaamolla. Vieressä diagnostiikkaohjelma kannettavalla tietokoneella, taustalla moottorikelkkoja."
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="cut-left absolute inset-0 block"
            imgClassName="h-full w-full object-cover object-[38%_50%]"
          />
          <div aria-hidden="true" className="cut-left absolute inset-0 bg-gradient-to-t from-oil/70 via-transparent to-transparent" />
          <figcaption className="absolute bottom-4 left-4 right-4 flex items-center gap-3 text-sm text-white/90 sm:bottom-6 sm:left-auto sm:right-6 sm:max-w-xs">
            <span aria-hidden="true" className="mono shrink-0 bg-ignition px-2 py-1 text-[0.7rem] uppercase tracking-[0.12em] text-white">
              ECM
            </span>
            Mercuryn nelitahtimoottorin ohjausyksikön tietojen tarkistus korjaamolla.
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

function Seasons() {
  const panels = [
    {
      to: '/palvelut/peramoottorit',
      season: 'Vesille',
      title: 'Perämoottorit',
      text: 'Kausihuolto, vianhaku ja korjaukset Honda-, Suzuki-, Yamaha- ja Mercury-perämoottoreille. Myös uusien moottorien asennukset ja luovutushuollot.',
      image: 'piha-kevathuolto' as const,
      position: 'object-center',
      alt: 'Veneitä perämoottoreineen Hyttimotorsin korjaamon pihalla kevät­huollossa.',
      credit: 'Korjaamon piha kevät­huollossa',
      cta: 'Perämoottorien huolto',
      id: 'service-outboards',
    },
    {
      to: '/palvelut/moottorikelkat',
      season: 'Lumelle',
      title: 'Moottorikelkat',
      text: 'Kelkkojen huolto ja korjaus, iskunvaimentimet ja Rotax E-TEC -avaimet. Lynx ja Ski-Doo ovat tuttuja 35 vuoden jälleenmyyjäajalta.',
      image: snowmobileStock.image,
      alt: snowmobileStock.alt,
      credit: snowmobileStock.credit,
      position: 'object-[45%_50%] lg:object-[20%_50%] xl:object-[6%_50%]',
      cta: 'Moottorikelkkojen huolto',
      id: 'service-snowmobiles',
    },
  ]
  return (
    <section className="bg-paper py-16 sm:py-24" aria-labelledby="kaudet">
      <Container>
        <SectionHeading
          id="kaudet"
          eyebrow="Kaksi kautta, yksi korjaamo"
          title="Kun jäät lähtevät – ja kun lumi tulee."
          intro="Perämoottori ja moottorikelkka kaipaavat huoltoa eri vuodenaikoina. Samasta korjaamosta saat molemmat, ja varaosat samalla kertaa."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {panels.map((p) => (
            <Link
              key={p.to}
              to={p.to}
              onClick={() => track('service_interest', { service: p.id, location: 'seasons' })}
              className="group on-dark relative flex min-h-[420px] flex-col justify-end overflow-hidden bg-oil p-6 text-white sm:min-h-[520px] sm:p-9"
              data-reveal=""
            >
              <ResponsiveImage
                name={p.image}
                alt={p.alt}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="absolute inset-0 block"
                imgClassName={`h-full w-full object-cover ${p.position} transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]`}
              />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-oil via-oil/55 to-oil/0" />
              <span className="absolute right-4 top-4 bg-oil/70 px-2 py-1 text-[0.7rem] text-white/80 backdrop-blur-sm">{p.credit}</span>
              <span className="relative">
                <span className="eyebrow flex items-center gap-3 text-ember">
                  <span aria-hidden="true" className="wing-mark text-[0.62rem]" />
                  {p.season}
                </span>
                <span className="cq mt-3 block">
                  <span className="display display-lg block">{p.title}</span>
                </span>
                <span className="mt-3 block max-w-[46ch] text-white/85">{p.text}</span>
                <span className="link-arrow mt-6 text-white">
                  {p.cta} <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  )
}

function Diagnostics() {
  const { open, view } = useLightbox(
    [{ image: 'ecm-kayttotunnit', alt: 'Diagnostiikkaohjelman taulukko: moottorin käyttötunnit kierrosalueittain.', caption: 'Alkuperäinen näkymä: ECM-tiedot, käyttötunnit kierrosalueittain eriteltyinä.' }],
    'Diagnostiikkakuva',
  )
  return (
    <section className="on-dark relative overflow-hidden bg-oil py-16 text-white sm:py-24" aria-labelledby="diagnostiikka">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start lg:gap-16">
        <div>
          <SectionHeading
            id="diagnostiikka"
            tone="dark"
            eyebrow="Diagnostiikka"
            title="Moderni perämoottori muistaa, miten sitä on ajettu."
            intro="Moottorin ohjausyksikkö (ECM) tallentaa käyttötunnit, vikakoodit ja anturiarvot. Diagnostiikkalaitteella ne saadaan esiin huollon yhteydessä – tietoa, jota ei näe koneen päältä."
          />
          <ul className="mt-8 space-y-3 text-white/85" data-reveal="">
            {['Vikahistoria: mitä koodeja on tallentunut ja milloin', 'Käyttötunnit kierrosalueittain', 'Anturiarvot graafisena monitorinäkymänä', 'Raportti tulostettuna huollon päätteeksi'].map((t) => (
              <li key={t} className="flex gap-3">
                <span aria-hidden="true" className="wing-mark mt-2 text-[0.5rem]" />
                {t}
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={(e) => open(0, e.currentTarget)}
            className="group mt-10 flex w-full max-w-md items-center gap-4 border border-white/15 p-2 pr-4 text-left hover:border-white/40"
            data-reveal=""
          >
            <ResponsiveImage name="ecm-kayttotunnit" alt="" sizes="160px" className="block w-36 shrink-0" imgClassName="aspect-[4/3] w-full object-cover" />
            <span className="text-sm text-white/80">
              <span className="block font-semibold text-white">Katso alkuperäinen näkymä</span>
              Kuva korjaamon diagnostiikkaohjelmasta, josta viereiset lukemat on otettu.
            </span>
          </button>
          {view}
        </div>
        <div data-reveal="">
          <p className="eyebrow text-chrome">Esimerkki korjaamon diagnostiikasta</p>
          <h3 className="mt-3 text-2xl font-bold [font-stretch:108%]">Yamaha-perämoottorin käyttötunnit kierrosalueittain</h3>
          <div className="mt-6">
            <EcmChart />
          </div>
          <p className="mt-5 max-w-[60ch] text-white/75">
            <strong className="font-semibold text-white">Mitä lukemat kertovat?</strong> Tämä kone on käynyt 675 tunnista yli kolme neljäsosaa alle 1000 kierroksella – lähinnä
            tyhjäkäynnillä ja hiljaisessa ajossa. Käyttöhistoria kertoo, miten moottoria on oikeasti käytetty.
          </p>
        </div>
      </Container>
    </section>
  )
}

function Services() {
  return (
    <section className="bg-paper py-16 sm:py-24" aria-labelledby="palvelut-otsikko">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id="palvelut-otsikko" eyebrow="Palvelut" title="Mitä korjaamolla tehdään" intro="Hinnat näkyvät niissä palveluissa, joille hinta on julkaistu. Muista töistä saat arvion, kun kerrot koneen merkin, mallin ja vuosimallin." />
          <TextLink to="/palvelut" className="shrink-0">
            Kaikki palvelut
          </TextLink>
        </div>
        <div className="mt-12">
          <ServiceIndex />
        </div>
      </Container>
    </section>
  )
}

function Heritage() {
  const { open, view } = useLightbox(
    [
      {
        image: 'honda-bf75d-luovutus',
        alt: 'Valkoinen ohjaamovene trailerilla Hyttimotorsin korjaamon edessä, perässä Honda BF75D -perämoottori.',
        caption: 'Asennettu ja luovutushuollettu Honda BF75D – valmiina palvelukseen.',
      },
    ],
    'Korjaamon kuva',
  )
  const facts = [
    { k: `${company.dealerFrom}–${company.dealerTo}`, v: 'Nordtrackin, Bombardierin ja BRP:n jälleenmyyjänä' },
    { k: String(company.registered), v: 'Hyttimotors Ky kaupparekisteriin' },
    { k: 'Nyt', v: 'Suzuki Marine -jälleenmyyjä, Honda-takuuhuollot ja Yamahan alkuperäiset varaosat' },
  ]
  return (
    <section className="bg-paper-2 py-16 sm:py-24" aria-labelledby="historia">
      <Container className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-20">
        <div className="relative" data-reveal="">
          <button type="button" onClick={(e) => open(0, e.currentTarget)} className="group relative block w-full overflow-hidden text-left">
            <ResponsiveImage
              name="honda-bf75d-luovutus"
              alt="Valkoinen ohjaamovene trailerilla Hyttimotorsin korjaamon edessä, perässä Honda BF75D -perämoottori."
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="cut-right block"
              imgClassName="aspect-[3/2] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <span className="sr-only">Suurenna kuva</span>
          </button>
          <p className="mt-4 max-w-[52ch] text-sm text-ink-soft">
            Korjaamolla asennettu ja luovutushuollettu Honda BF75D ammattikäyttöön lähtevässä veneessä. Taustalla korjaamon kyltti Wahlforssinkadulla.
          </p>
          {view}
        </div>
        <div>
          <SectionHeading
            id="historia"
            eyebrow={`Vuodesta ${company.dealerFrom}`}
            title="35 vuotta kelkkojen jälleenmyyjänä. Sama korjaamo huoltaa myös perämoottorisi."
          />
          <dl className="mt-10 border-t border-ink/20" data-reveal="">
            {facts.map((f) => (
              <div key={f.k} className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-ink/20 py-4 sm:grid-cols-[9rem_1fr]">
                <dt className="mono tabular text-lg font-medium text-ignition">{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>
          <TextLink to="/yritys" className="mt-8">
            Lue lisää yrityksestä
          </TextLink>
        </div>
      </Container>
    </section>
  )
}

function ForSale() {
  const latest = listingsByDate.slice(0, 4)
  const { open, view } = useLightbox(
    latest.map((l) => ({ image: l.image, alt: l.title, caption: `${l.title} – ${l.price}` })),
    'Tuotekuva',
  )
  return (
    <section className="bg-paper py-16 sm:py-24" aria-labelledby="myytavat-otsikko">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="myytavat-otsikko"
            eyebrow="Myytävät"
            title="Uusimmat myytävät osat"
            intro="Peräkoteloita, kelkanosia ja tarvikkeita osanumeroineen. Useimpia on vain yksi kappale, joten kysy saatavuus ennen noutoa."
          />
          <TextLink to="/myytavat" className="shrink-0">
            Kaikki myytävät ({listingsByDate.length})
          </TextLink>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {latest.map((l, i) => (
            <li key={l.id} data-reveal="">
              <ListingCard listing={l} onZoom={(el) => open(i, el)} />
            </li>
          ))}
        </ul>
        {view}
      </Container>
    </section>
  )
}

function Questions() {
  return (
    <section className="bg-paper pb-16 sm:pb-24" aria-labelledby="kysymykset">
      <Container>
        <div className="grid gap-12 border-t border-ink/15 pt-16 sm:pt-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <SectionHeading id="kysymykset" eyebrow="Ennen kuin soitat" title="Nopein tapa saada vastaus" />
          <div className="mt-8 bg-white p-6 sm:p-8" data-reveal="">
            <p className="font-bold">Kerro yhteydenotossa:</p>
            <ul className="mt-4 space-y-3">
              {['Laitteen merkki, malli ja vuosimalli', 'Sarjanumero, jos se on käsillä', 'Mitä haluat tehtävän tai miten vika ilmenee', 'Varaosakyselyssä osanumero'].map((t) => (
                <li key={t} className="flex gap-3">
                  <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-ignition" strokeWidth={3} />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <InquiryButton location="checklist" />
              <CallButton location="checklist" tone="light" />
            </div>
          </div>
        </div>
        <div data-reveal="">
          <h3 className="text-2xl font-bold [font-stretch:108%]">Usein kysyttyä</h3>
          <div className="mt-6">
            <Faq items={faqs.general} />
          </div>
        </div>
        </div>
      </Container>
    </section>
  )
}

export function HomePage() {
  return (
    <>
      <Hero />
      <Seasons />
      <Diagnostics />
      <Services />
      <Heritage />
      <ForSale />
      <Questions />
      <CtaBand
        location="home_closing"
        title="Kerro koneesi merkki ja malli – sovitaan, mitä sille tehdään."
        text={`Soita, lähetä huoltopyyntö tai tule käymään korjaamolla osoitteessa ${company.street}, ${company.city}.`}
      />
    </>
  )
}
