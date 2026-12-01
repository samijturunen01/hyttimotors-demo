/**
 * Verified company facts in display form (sources: docs/CONTENT_SOURCES.md).
 * Pure data – also imported by src/routes.ts, so no React or build constants here.
 */
import { site } from '../../site.config'

const b = site.business
const addressQuery = encodeURIComponent(`${b.address.street}, ${b.address.postalCode} ${b.address.city}`)

export const company = {
  name: site.name,
  legalName: b.legalName,
  businessId: b.businessId,
  phone: b.phone,
  email: b.email,
  street: b.address.street,
  postalCode: b.address.postalCode,
  city: b.address.city,
  /** www.hyttimotors.com: "Avoinna: ma-pe 8-16". */
  hoursShort: 'ma–pe 8–16',
  hoursLong: 'Maanantaista perjantaihin klo 8–16',
  /** BRP lineage dealer 1987–2022 (www.hyttimotors.com, Tarjoukset). */
  dealerFrom: 1987,
  dealerTo: 2022,
  /** Registered in the Trade Register 25.11.1992 (PRH). */
  registered: 1992,
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Hyttimotors')}%2C+${addressQuery}`,
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${addressQuery}`,
  mapsEmbedUrl: `https://maps.google.com/maps?q=${addressQuery}&z=15&hl=fi&output=embed`,
} as const

/** Brands and what the company verifiably does with them. */
export const brands = [
  {
    name: 'Suzuki',
    area: 'Perämoottorit',
    role: 'Suzuki Marine -jälleenmyyjä',
    note: 'Hyttimotors on Suzuki Marinen jälleenmyyjäluettelossa. Suzuki-perämoottorien varaosat ja huolto.',
  },
  {
    name: 'Honda',
    area: 'Perämoottorit',
    role: 'Takuuhuollot, varaosat ja tarvikkeet',
    note: 'Honda-perämoottorien takuuhuollot, varaosat ja tarvikkeet sekä asennukset ja luovutushuollot.',
  },
  {
    name: 'Yamaha',
    area: 'Perämoottorit, kelkat, mönkijät',
    role: 'Alkuperäiset varaosat',
    note: 'Yamahan alkuperäiset varaosat myös moottorikelkkoihin ja mönkijöihin. Perämoottorien diagnostiikka Yamahan omalla järjestelmällä.',
  },
  {
    name: 'Mercury',
    area: 'Perämoottorit',
    role: 'Huolto ja ECM-diagnostiikka',
    note: 'Mercury-nelitahtimoottorien ohjausyksikön tietojen tarkistus ja raportti huollon yhteydessä.',
  },
  {
    name: 'BRP · Lynx · Ski-Doo',
    area: 'Moottorikelkat',
    role: 'Jälleenmyyjä 1987–2022, varaosavarasto',
    note: 'Pitkä historia Nordtrackin, Bombardierin ja BRP:n jälleenmyyjänä. Varastossa osia, joita ei enää toimiteta BRP:n kautta.',
  },
  {
    name: 'Iron Baltic',
    area: 'Mönkijät',
    role: 'Lisävarusteet',
    note: 'Puskulevyt, kulmalevyt ja vinssiliinat mönkijöihin – kysy tarjous.',
  },
] as const
