/**
 * Items for sale, transcribed from www.hyttimotors.com ("Tarjoukset" and "Myytävät", read
 * 1.12.2026). Prices, part numbers, stock and dates are exactly as published there; only the
 * wording is tidied. Supplier marketing claims that cannot be verified were left out.
 * The owner must confirm availability before production (docs/CONTENT_SOURCES.md).
 */
import type { ImageName } from '../core/media/ResponsiveImage'

export type ListingCategory = 'kelkat' | 'peramoottorit' | 'muut'

export interface Listing {
  id: string
  image: ImageName
  category: ListingCategory
  title: string
  partNo?: string
  /** Extra OEM / alternative numbers. */
  altNumbers?: string
  details?: readonly string[]
  fits?: readonly string[]
  /** Current price as published, e.g. "40,00 €". */
  price: string
  /** Unit or qualifier after the price ("/ pari", "vaihtohinta"). */
  priceNote?: string
  /** Earlier / normal price as published ("ovh", "VPI-hinta"). */
  normalPrice?: string
  normalLabel?: string
  stock?: string
  /** "Ei toimiteta enää BRP:n kautta" etc. */
  notice?: string
  /** Date the item was added (ISO) – shown as published. */
  added?: string
  /** Month the price was confirmed, when published ("11/2023"). */
  priceChecked?: string
}

export const CATEGORY_LABELS: Record<ListingCategory, string> = {
  kelkat: 'Moottorikelkat',
  peramoottorit: 'Perämoottorit ja veneily',
  muut: 'Mönkijät ja muut',
}

const BRP_NOTICE = 'Ei toimiteta enää BRP:n kautta'

export const listings: readonly Listing[] = [
  // ---- Perämoottorit ----
  {
    id: '3cc035f4',
    image: 'tuote-3cc035f4',
    category: 'peramoottorit',
    title: 'Yamaha F200XCA – täydellinen perä',
    partNo: '6DA-45300-14-8D',
    details: ['Sisältää vesipumpun', 'Sopii mm. F200XCA-2022-malliin, X-pitkä', 'Vähän ajetusta järvikoneesta', 'Hinta toimitettuna kotiovelle'],
    price: '2 400,00 €',
    added: '2026-01-07',
  },
  {
    id: '0567ddf3',
    image: 'tuote-0567ddf3',
    category: 'peramoottorit',
    title: 'Suzuki DF70/90A – täydellinen perä (2017→)',
    partNo: '55110-87L32-YAY',
    details: ['Kotelon numero 55110-87L32-YAY', 'Sopii vuodesta 2009 eteenpäin – tämä on 2017-mallinen'],
    price: '2 200,00 €',
    added: '2026-01-07',
  },
  {
    id: '48325038',
    image: 'tuote-48325038',
    category: 'peramoottorit',
    title: 'Suzuki DF40/50 – peräkotelo, kunnostettu',
    partNo: '55100-87J50-0EP',
    details: ['Kunnostettu peräkotelo järvikoneesta, evä korjattu', 'Ehjä ja puhdas, ei hapettumia'],
    price: '850,00 €',
    added: '2026-01-07',
  },
  {
    id: '8500a284',
    image: 'tuote-8500a284',
    category: 'peramoottorit',
    title: 'Yamaha – peräkotelo',
    partNo: '67C-45301-00-8D',
    altNumbers: '67C45301008D · 67C-45301-00-4D · 67C45301004D',
    fits: ['F50FETL (2006, 004D, A)', 'F30A', 'F40B'],
    price: '480,00 €',
    added: '2026-01-07',
  },
  {
    id: '4d26111a',
    image: 'tuote-4d26111a',
    category: 'peramoottorit',
    title: 'Marine Pro -kaukosäätölaite, 2-tahtinen',
    partNo: '127-8-04102',
    details: [
      'Kolmitoiminen vaihde: eteen, vapaa, peruutus (vetävällä kaasulla)',
      'Dual Action: kaasu ja vaihde samassa vivussa',
      'Erillinen kytkin kylmäkäynnistystä varten',
      'Asennus oikealle, vetävä malli, väri tummanharmaa',
      'Pituus 28 cm, korkeus 15 cm, paksuus 5 cm',
    ],
    price: '150,00 €',
    priceNote: '/ kpl',
    normalPrice: '209,00 €',
    stock: '1 kpl',
    priceChecked: '11/2023',
  },

  // ---- Moottorikelkat ----
  {
    id: '5af0f9cc',
    image: 'tuote-5af0f9cc',
    category: 'kelkat',
    title: 'Sno-X-starttimoottori, Arctic Cat',
    partNo: '91-190737',
    price: '140,00 €',
    normalPrice: '240,00 €',
    added: '2025-12-03',
  },
  {
    id: '4aa04a91',
    image: 'tuote-4aa04a91',
    category: 'kelkat',
    title: 'Ski-Doo-takaiskunvaimennin lisäsäiliöllä – huollettu, käytetty',
    partNo: '503193173',
    fits: ['MXZ X-RS 600HOE XS RS, 2014 – rMotion-takajousitus'],
    price: '345,00 €',
    normalPrice: '680,00 €',
    added: '2025-01-07',
  },
  {
    id: '0c8e3805',
    image: 'tuote-0c8e3805',
    category: 'kelkat',
    title: 'Suksen nokkakahva, Lava Red',
    partNo: '505073388',
    details: ['Värjättyä polyeteeniä'],
    fits: ['Pilot DS', 'Pilot DS2', 'Blade ja Blade DS'],
    price: '40,00 €',
    added: '2024-03-21',
  },
  {
    id: '4923f387',
    image: 'tuote-4923f387',
    category: 'kelkat',
    title: 'Yamaha-starttimoottori',
    partNo: '91-190742',
    altNumbers: 'OEM 8BB-81800-01-00 · 84N818005100 · 8L6818005000 · 8Y3818005100',
    fits: [
      'Yamaha CS340 Ovation 1994–2000',
      'Yamaha ET410 Enticer II LT 1994–1995',
      'Yamaha PZ480 Phazer II 1994–1996',
      'Yamaha PZ480 Phazer II ST 1994–1995',
      'Yamaha VK540 Viking 2017–2020',
      'Yamaha VT480 Venture XL 1991–1997',
    ],
    price: '195,00 €',
    added: '2023-01-13',
  },
  {
    id: '20bb9f44',
    image: 'tuote-20bb9f44',
    category: 'kelkat',
    title: 'Lynx / Ski-Doo – lampun ja tuulilasin muotosuoja',
    partNo: '517303979',
    price: '75,00 €',
    normalPrice: '129,00 €',
    stock: '1 kpl',
    added: '2022-11-04',
  },
  {
    id: '846c6fa7',
    image: 'tuote-846c6fa7',
    category: 'kelkat',
    title: 'Sno-X-säilytyspeite 330 cm, XL',
    price: '75,00 €',
    added: '2022-01-07',
  },
  {
    id: '7e93cede',
    image: 'tuote-7e93cede',
    category: 'kelkat',
    title: 'Taustapeilisarja, Lynx REX²',
    partNo: '860201156',
    details: ['Tuulilasin taakse asennettava sarja – vakaa näkyvyys taakse', 'Sopii REX2-malleihin'],
    price: '115,00 €',
    stock: '1 sarja',
    added: '2021-12-03',
  },
  {
    id: '40f19526',
    image: 'tuote-40f19526',
    category: 'kelkat',
    title: 'Rotax 503 -kampiakseli, CVTech AAB tehdaskunnostettu',
    partNo: '4210011',
    details: ['PTO-laakerit 35 mm', 'Vaihtotuote: vaihdossa tarvitaan aina vanha kampiakseli'],
    fits: ['Rotax 503, 1990–1996'],
    price: '625,00 €',
    priceNote: 'vaihtohinta',
    stock: '1 kpl',
    added: '2021-11-26',
    priceChecked: '3/2024',
  },
  {
    id: 'd8cec0ea',
    image: 'tuote-d8cec0ea',
    category: 'kelkat',
    title: 'Ski-Doo-kelkkapeite Intense Rap-Clip',
    partNo: '860201376',
    details: ['REV-XM, keskikorkea tai korkea tuulilasi', 'Hinta toimitettuna, 175,00 € alv 0 %'],
    price: '220,00 €',
    added: '2021-04-12',
  },
  {
    id: '5c613bf8',
    image: 'tuote-5c613bf8',
    category: 'kelkat',
    title: 'Sähkötuulettimen (flektin) pelti',
    partNo: '605254916',
    fits: [
      'YETI Pro Army V-800, 2010–2012',
      'YETI Pro V-800, 2010–2011',
      'Skandic SWT V800 Yeti II, 2011–2012',
      'Skandic SWT V-800, 2007–2008',
      'Skandic SWT V800, 2010',
      'Skandic SWT, 2009',
    ],
    price: '40,00 €',
    normalPrice: '89,00 €',
    normalLabel: 'VPI-hinta',
    notice: BRP_NOTICE,
    added: '2020-11-19',
  },
  {
    id: '5222f77d',
    image: 'tuote-5222f77d',
    category: 'kelkat',
    title: 'Alatukivarsi, oikea (Full Moon RH Lower Arm)',
    partNo: '505072385',
    fits: ['Mm. Rave RE 600 E-TEC, 2009'],
    price: '150,00 €',
    normalPrice: '240,00 €',
    stock: '1 kpl',
    added: '2020-11-19',
  },
  {
    id: '872066fe',
    image: 'tuote-872066fe',
    category: 'kelkat',
    title: 'HD-suojasarja vaihdelaatikolle ja jarrulevylle',
    partNo: '860201134',
    fits: ['Lynx REX2 ja XU'],
    price: '100,00 €',
    notice: BRP_NOTICE,
    added: '2020-11-19',
  },
  {
    id: '75fe0313',
    image: 'tuote-75fe0313',
    category: 'kelkat',
    title: 'Etupuskuri Indy 88–96',
    partNo: 'DUELL 92-733',
    fits: ['Kaikki Indy-mallit 1980–96 ”vanhalla” kuomulla'],
    price: '30,00 €',
    normalPrice: '47,00 €',
    stock: '1 kpl',
    added: '2020-11-19',
  },
  {
    id: '339b1b46',
    image: 'tuote-339b1b46',
    category: 'kelkat',
    title: 'Tavaratilan muovi',
    partNo: '605354279',
    fits: ['Mm. Rave Xtrim Std 550F, 2007'],
    price: '60,00 €',
    stock: '1 kpl',
    notice: BRP_NOTICE,
    added: '2020-11-19',
  },
  {
    id: '08e0f981',
    image: 'tuote-08e0f981',
    category: 'kelkat',
    title: 'Puskuri',
    partNo: '605349543',
    price: '40,00 €',
    stock: '1 kpl',
    notice: BRP_NOTICE,
    added: '2020-11-19',
  },
  {
    id: 'e60125a6',
    image: 'tuote-e60125a6',
    category: 'kelkat',
    title: 'Sno-X-kaasuiskunvaimennin, telasto taka',
    partNo: '84-1232',
    details: ['Pituus max 463,5 mm / min 384,1 mm', 'Reiät: tanko 20 mm, runko 20 mm', 'Ei puslia, tyyppi kaasu'],
    price: '95,00 €',
    normalPrice: '141,00 €',
    stock: '1 kpl',
    priceChecked: '11/2023',
  },
  {
    id: 'ca66a30b',
    image: 'tuote-ca66a30b',
    category: 'kelkat',
    title: 'Sno-X Ripper Four -ohjaripari 4″, kovametalli',
    partNo: '881-4450',
    fits: [
      'Lynx RCG',
      'Lynx Racing –2002',
      'Lynx Super Touring 600 –2003',
      'Lynx Rave 800, SP 2002–03',
      'Lynx Sport Touring 600, 800 2003–04',
      'Lynx Enduro SP 500, 600, 700 2002–03',
      'Ski-Doo Precision ski 2002–',
      'Ski-Doo Elite 2004–05',
      'Ski-Doo Expedition TUC 2005',
      'Ski-Doo Grand Touring SE 2002–03',
      'Ski-Doo GSX 380, 500F 2004–05',
      'Ski-Doo GTX 380, 500F 2005',
      'Ski-Doo Legend GS, SE 2002',
      'Ski-Doo Legend SE Sport 2003–04',
      'Ski-Doo Legend GT SE Sport 2004',
      'Ski-Doo Legend 2005',
      'Ski-Doo Mach Z 2003–05',
      'Ski-Doo MXZ Adrenaline 2002–03',
      'Ski-Doo Renegade, Sport 2002',
      'Ski-Doo MXZ REV 2003–04',
      'Ski-Doo MXZ 2005',
    ],
    price: '60,00 €',
    priceNote: '/ pari',
    normalPrice: '90,00 € / pari',
    stock: '2 paria',
  },
  {
    id: '553edf75',
    image: 'tuote-553edf75',
    category: 'kelkat',
    title: 'Sno-X Ripper Four -ohjaripari 4″, kovametalli',
    partNo: '881-4635',
    fits: ['Yamaha Phazer 500 1999–00', 'Yamaha Venture XL 1999–00'],
    price: '55,00 €',
    priceNote: '/ pari',
    normalPrice: '90,00 €',
    stock: '1 pari',
  },
  {
    id: 'c0d7ca29',
    image: 'tuote-c0d7ca29',
    category: 'kelkat',
    title: 'Bombardier Ski-Doo -ohjurit',
    partNo: '505067320',
    price: '70,00 €',
    stock: '1 pari',
    notice: BRP_NOTICE,
  },
  {
    id: '05c5afff',
    image: 'tuote-05c5afff',
    category: 'kelkat',
    title: 'Woody’s-ohjausraudat Polaris, Racing-malli',
    details: ['Sopivuus DUELL 883-1225-2'],
    price: '80,00 €',
    normalPrice: '120,00 €',
    stock: '1 pari',
  },
  {
    id: 'fce8abfc',
    image: 'tuote-fce8abfc',
    category: 'kelkat',
    title: 'Ski bridge SLP-sukseen',
    partNo: '605354902',
    price: '50,00 €',
    priceNote: 'yhteensä 2 kpl',
    normalPrice: '49,00 € / kpl',
    stock: '2 kpl',
  },
  {
    id: '7e3e726f',
    image: 'tuote-7e3e726f',
    category: 'kelkat',
    title: 'QRS-rullat, titaani – Ski-Doo ja Lynx',
    details: [
      'Akselireikä 8,2 mm, halkaisija 22,0 mm, korkeus 14,3 mm',
      'Malleihin, joissa QRS-toisiovariaattori',
      'Pelkät rullat 80,00 € / 2 kpl',
    ],
    price: '105,00 €',
    priceNote: 'sarja, sis. tapit',
  },
  {
    id: '1eae656e',
    image: 'tuote-1eae656e',
    category: 'kelkat',
    title: 'Sno-X-takalyhdyn lasi, Polaris',
    partNo: '81-107',
    price: '5,00 €',
    stock: '1 kpl',
  },

  // ---- Mönkijät ja muut ----
  {
    id: '3c044bfa',
    image: 'tuote-3c044bfa',
    category: 'muut',
    title: 'Segway Snarler AT6 Full Version – ajovalmiina',
    details: [
      'Vinssi 2500 lbs, LED-ajovalot, käsisuojat ja USB-latauspistoke',
      'Säädettävät iskunvaimentimet',
      'Lukittavat tasauspyörästöt edessä ja takana',
      '14″ alumiinivanteet ja Iron Baltic -puskulevyn kiinnike',
      'Takuu yksityiskäytössä 2 vuotta',
    ],
    price: '6 550,00 €',
    priceNote: 'ilman puskulevyä ja tavaralaatikkoa',
    added: '2025-03-18',
  },
  {
    id: 'cc89c341',
    image: 'tuote-cc89c341',
    category: 'muut',
    title: 'Can-Am-pölykapseli / mutterisuoja',
    partNo: '705400563',
    price: '14,00 €',
    priceNote: '/ kpl',
    normalPrice: '20,00 €',
    added: '2023-01-17',
  },
  {
    id: '3058fcdd',
    image: 'tuote-3058fcdd',
    category: 'muut',
    title: 'ITP Mud Lite -rengas 23x8.00-11, 6-ply',
    details: ['Yleisrengas, joka toimii erilaisilla alustoilla', 'Vahva rakenne, 6-kankainen'],
    price: '95,00 €',
    priceNote: '/ kpl',
    stock: '2 kpl',
    added: '2023-01-17',
    priceChecked: '9/2025',
  },
  {
    id: '77f4b80c',
    image: 'tuote-77f4b80c',
    category: 'muut',
    title: 'Iron Baltic -kulmalevyt puskulevyyn',
    details: ['Sopivat puskulevyihin 04.100, 04.300 ja 04.800', 'Lisää työleveyttä 150 mm', 'Teräs, jauhemaalattu, paino 5,4 kg'],
    price: '148,00 €',
    stock: '1 sarja, heti saatavana',
    added: '2023-01-12',
  },
  {
    id: 'c358a1d0',
    image: 'tuote-c358a1d0',
    category: 'muut',
    title: 'Iron Baltic -vinssiliinapaketti lumilevykäyttöön',
    details: [
      'Korvaa perinteisen vaijerin lumilevykäytössä',
      'Rullakita suurella alarullalla – parempi liinan kulma',
      '30 mm liina 1,5 m ja 6 mm synteettinen köysi 5,5 m',
    ],
    price: '99,00 €',
    stock: '1 kpl, heti saatavana',
    added: '2023-01-12',
  },
  {
    id: 'c126cab6',
    image: 'tuote-c126cab6',
    category: 'muut',
    title: 'Protaper-ohjaustanko SE Factory Suzuki, musta',
    partNo: '63-5229-0',
    price: '40,00 €',
    normalPrice: '85,00 €',
    stock: '1 kpl',
  },
]

/** Newest first; undated items keep their published order at the end. */
export const listingsByDate: readonly Listing[] = [...listings].sort((a, b) => (b.added ?? '').localeCompare(a.added ?? ''))

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  return `${d}.${m}.${y}`
}

/** Text used to prefill the inquiry form ("Kysy tuotteesta"). */
export const listingQuery = (l: Listing) => `${l.title}${l.partNo ? ` (${l.partNo})` : ''}`
