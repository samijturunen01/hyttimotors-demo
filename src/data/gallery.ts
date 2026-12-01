/**
 * Authentic workshop photos from www.hyttimotors.com ("Huolto – käyttämämme laitteet ja
 * menetelmät"). Captions follow the original captions; alt texts describe what is visible.
 */
import type { ImageName } from '../core/media/ResponsiveImage'

export interface GalleryPhoto {
  image: ImageName
  caption: string
  alt: string
  tag: 'Diagnostiikka' | 'Huolto' | 'Korjaamo'
}

export const workshopGallery: readonly GalleryPhoto[] = [
  {
    image: 'hero-mercury-diagnostiikka',
    caption: 'Mercuryn nelitahtimoottorin ECM-tietojen tarkistus.',
    alt: 'Mercury-perämoottori kansi auki korjaamossa, vieressä diagnostiikkaohjelma kannettavalla tietokoneella. Taustalla moottorikelkkoja.',
    tag: 'Diagnostiikka',
  },
  {
    image: 'yamaha-f80-diagnostiikka',
    caption: 'Yamaha F80BET:n kausihuollossa tehtävä ECM-tietojen tarkistus.',
    alt: 'Yamaha-perämoottori kansi auki, vieressä mittarein varustettu diagnostiikkakärry ja kannettava tietokone.',
    tag: 'Diagnostiikka',
  },
  {
    image: 'ecm-tiedot',
    caption: 'Yamaha F80BET: ECM-tiedot ja käyttöhistoria.',
    alt: 'Yamaha Diagnostic System -ohjelman näkymä kannettavan tietokoneen näytöllä.',
    tag: 'Diagnostiikka',
  },
  {
    image: 'ecm-kayttotunnit',
    caption: 'ECM-tiedot: käyttötunnit kierrosalueittain eriteltyinä.',
    alt: 'Diagnostiikkaohjelman taulukko, jossa moottorin käyttötunnit on jaettu kierrosalueittain.',
    tag: 'Diagnostiikka',
  },
  {
    image: 'ecm-monitori',
    caption: 'Moottorin anturiarvot graafisena monitorinäyttönä.',
    alt: 'Diagnostiikkaohjelman Engine Monitor -näkymä, jossa anturiarvot piirtyvät käyrinä.',
    tag: 'Diagnostiikka',
  },
  {
    image: 'ecm-vikahistoria',
    caption: 'Diagnostiikkaohjelman vikahistoria (Diagnosis Record).',
    alt: 'Diagnostiikkaohjelman vikahistorianäkymä, jossa on lueteltu tallentuneet vikakoodit.',
    tag: 'Diagnostiikka',
  },
  {
    image: 'mercury-115-ecm-raportti',
    caption: 'Mercury 115 EFI:n ECM-loppuraportti tulostettuna.',
    alt: 'Mercury FourStroke EFI -perämoottorin kansi, jonka päälle on teipattu tulostettu ECM-raportti.',
    tag: 'Diagnostiikka',
  },
  {
    image: 'yamaha-f40-diagnostiikka',
    caption: 'Huollossa ja diagnostiikassa ”uuden polven” Yamaha F40FET.',
    alt: 'Yamaha F40 -perämoottori telineessä, vieressä diagnostiikkakärry ja tietokone. Taustalla veneitä.',
    tag: 'Huolto',
  },
  {
    image: 'honda-bf35-jakohihna',
    caption: 'Honda BF35 BLAG, vuosimalli 1993, jakopään hihnan vaihdossa.',
    alt: 'Honda-perämoottori kansi irrotettuna veneen perässä korjaamon pihalla, jakopää esillä.',
    tag: 'Huolto',
  },
  {
    image: 'honda-bf75d-luovutus',
    caption: 'Asennettu ja luovutushuollettu Honda BF75D – valmiina palvelukseen.',
    alt: 'Valkoinen ohjaamovene trailerilla Hyttimotorsin korjaamon edessä, perässä Honda BF75D -perämoottori.',
    tag: 'Huolto',
  },
  {
    image: 'piha-kevathuolto',
    caption: 'Kalustoa kevät­huollossa 30.4.2008.',
    alt: 'Useita veneitä Mercury- ja Yamaha-perämoottoreineen Hyttimotorsin korjaamon pihalla aurinkoisena kevätpäivänä.',
    tag: 'Korjaamo',
  },
  {
    image: 'iskunvaimennin-huoltolaite',
    caption: 'Iskunvaimentimien huollot, säädöt ja korjaukset.',
    alt: 'Iskunvaimentimia, työkaluja ja iskunvaimentimien huoltolaitteisto korjaamon työpöydällä.',
    tag: 'Huolto',
  },
]

/** Diagnostic read-out from the published photo "ECM-tiedot: käyttötunnit kierrosalueittain". */
export const ecmReadout = {
  ecmNo: '68V8591A12',
  totalHours: 675,
  bands: [
    { range: '< 1000', hours: 515.1 },
    { range: '1000–2000', hours: 124.8 },
    { range: '2000–3000', hours: 3.3 },
    { range: '3000–4000', hours: 8.0 },
    { range: '4000–5000', hours: 19.1 },
    { range: '5000–6000', hours: 5.4 },
    { range: '6000–7000', hours: 0.0 },
  ],
} as const

/**
 * The only illustrative (non-Hyttimotors) photo: two snowmobiles on frozen Lake Inari.
 * Manfred Werner (Tsui), CC BY-SA 3.0, Wikimedia Commons – credited wherever it is shown
 * (docs/ASSET_PROVENANCE.md, docs/IMAGE_REPLACEMENT_LIST.md).
 */
export const snowmobileStock = {
  image: 'kelkat-inarijarvi',
  alt: 'Kaksi valkoista moottorikelkkaa ajaa vauhdilla jäätyneen järven lumisella selällä.',
  credit: 'Kuvituskuva: Manfred Werner, CC BY-SA 3.0',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:Inari,_Suomi_-_Finland_2013-03-10_Inarij%C3%A4rvi_snowmobile_e.jpg',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/deed.fi',
} as const satisfies { image: ImageName; alt: string; credit: string; sourceUrl: string; licenseUrl: string }
