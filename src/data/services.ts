/**
 * Service summaries shared by the homepage, the services overview and the route registry.
 * Only verified services and prices (www.hyttimotors.com) – see docs/CONTENT_SOURCES.md.
 * Pure data (also imported by src/routes.ts).
 */
import type { ImageName } from '../core/media/ResponsiveImage'
import type { InquiryTopic } from '../forms'
import { snowmobileStock } from './gallery'

export interface ServiceSummary {
  id: string
  path: string
  /** Short name in lists. */
  name: string
  /** One-line customer benefit. */
  summary: string
  /** Brands / scope tag shown with the summary. */
  tag: string
  /** Verified price, if one is published. */
  price?: string
  topic: InquiryTopic
  image: ImageName
  imageAlt: string
}

export const services: readonly ServiceSummary[] = [
  {
    id: 'service-outboards',
    path: '/palvelut/peramoottorit',
    name: 'Perämoottorien huolto ja korjaus',
    summary: 'Kausihuollot, vianhaku diagnostiikkalaitteilla, korjaukset sekä uusien moottorien asennukset ja luovutushuollot.',
    tag: 'Honda · Suzuki · Yamaha · Mercury',
    topic: 'peramoottori',
    image: 'yamaha-f80-diagnostiikka',
    imageAlt: 'Yamaha-perämoottori kansi auki huollossa, vieressä diagnostiikkakärry ja kannettava tietokone.',
  },
  {
    id: 'service-snowmobiles',
    path: '/palvelut/moottorikelkat',
    name: 'Moottorikelkkojen huolto',
    summary: 'Kelkkojen huolto ja korjaus 35 vuoden jälleenmyyjäkokemuksella – ja BRP-osia varastosta, myös sellaisia, joita ei enää toimiteta BRP:n kautta.',
    tag: 'Lynx · Ski-Doo · muut merkit kysy',
    topic: 'moottorikelkka',
    image: snowmobileStock.image,
    imageAlt: `${snowmobileStock.alt} (Kuvituskuva.)`,
  },
  {
    id: 'service-shocks',
    path: '/palvelut/iskunvaimentimet',
    name: 'Iskunvaimentimien huolto',
    summary: 'Iskunvaimentimien huollot, säädöt ja korjaukset omalla huoltolaitteistolla.',
    tag: 'Huolto · säätö · korjaus',
    price: 'alkaen 50 € / kpl',
    topic: 'iskunvaimennin',
    image: 'iskunvaimennin-huoltolaite',
    imageAlt: 'Korjaamon iskunvaimentimien huoltopiste: vaimentimia, työkaluja ja huoltolaitteisto työpöydällä.',
  },
  {
    id: 'service-ecu',
    path: '/palvelut/ecu-avainohjelmointi',
    name: 'Rotax E-TEC -avainohjelmointi',
    summary: 'Uusi avain irralliseen Rotax 600/800 E-TEC -ohjausyksikköön. Lähetä ECU postitse – koko kelkkaa ei tarvitse tuoda.',
    tag: 'Ski-Doo · Lynx · postitse koko Suomesta',
    price: '80 € + avain + lähetyskulut',
    topic: 'ecu',
    image: 'rotax-ecu',
    imageAlt: 'Rotax E-TEC -moottorinohjausyksikkö (ECU) ja johtosarjan liittimiä pöydällä.',
  },
] as const

/** Questions customers ask before they call – answers use verified facts only. */
export const faqs = {
  general: [
    {
      question: 'Mitä perämoottorimerkkejä huollatte?',
      answer:
        'Honda-, Suzuki-, Yamaha- ja Mercury-perämoottoreita. Suzukin osalta olemme Suzuki Marinen jälleenmyyjä, ja Honda-perämoottoreille teemme myös takuuhuollot. Jos koneesi on jotain muuta merkkiä, soita ja kysy.',
    },
    {
      question: 'Saako teiltä vielä BRP:n osia Lynxiin ja Ski-Doohon?',
      answer:
        'Kyllä. Varastoon on kertynyt osia ja kulutustarvikkeita vuosilta 1987–2022, jolloin toimimme jälleenmyyjänä – myös osia, joita ei enää toimiteta BRP:n kautta. Kerro osanumero tai kelkan malli ja vuosimalli.',
    },
    {
      question: 'Voiko Rotax E-TEC -ohjausyksikön lähettää postitse?',
      answer: 'Voi. Lähetä irrotettu ECU meille, niin ohjelmoimme siihen uuden avaimen. Ohjelmointi maksaa 80 €, lisäksi mallikohtaisen avaimen hinta ja lähetyskulut.',
    },
    {
      question: 'Mitä iskunvaimentimen huolto maksaa?',
      answer: 'Iskunvaimentimien huollot, säädöt ja korjaukset alkaen 50 € kappaleelta. Tarkka hinta riippuu vaimentimesta ja työn laajuudesta.',
    },
    {
      question: 'Milloin korjaamo on auki?',
      answer: 'Maanantaista perjantaihin klo 8–16. Korjaamo on Joensuussa osoitteessa Wahlforssinkatu 1.',
    },
    {
      question: 'Mitä tietoja huoltopyyntöön kannattaa kirjoittaa?',
      answer:
        'Laitteen merkki, malli ja vuosimalli – ja sarjanumero, jos se on käsillä. Kerro myös, mitä haluat tehtävän tai miten vika ilmenee. Varaosakyselyssä osanumero nopeuttaa asiaa eniten.',
    },
  ],
} as const
