/**
 * PROJECT ROUTE REGISTRY – Hyttimotors (Apollo, multi-page). Single source of truth for every URL,
 * title, description, the main navigation and structured data. Pure data: Playwright and Node load
 * this file too (no React, no build constants).
 */
import { site } from '../site.config'
import { defineRoutes, type JsonLdContext } from './core/routing/routes'
import { businessId, faqJsonLd, serviceJsonLd } from './core/seo/jsonld'
import { faqs, services } from './data/services'

const service = (id: string) => {
  const s = services.find((x) => x.id === id)
  if (!s) throw new Error(`Unknown service ${id}`)
  return s
}

const serviceLd =
  (id: string) =>
  ({ url, siteUrl }: JsonLdContext) => {
    const s = service(id)
    return [serviceJsonLd({ name: s.name, description: s.summary, url, siteUrl, areaServed: site.business.areaServed })]
  }

/** Opening hours merge into the LocalBusiness node by @id (verified: ma–pe 8–16). */
const openingHoursLd = ({ siteUrl }: JsonLdContext) => [
  {
    '@context': 'https://schema.org',
    '@type': site.business.schemaType,
    '@id': businessId(siteUrl),
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '16:00',
      },
    ],
  },
]

export const routes = defineRoutes(
  [
    {
      id: 'home',
      path: '/',
      title: 'Perämoottorien ja moottorikelkkojen huolto Joensuussa',
      description:
        'Hyttimotors huoltaa perämoottorit ja moottorikelkat Joensuussa: kausihuollot, diagnostiikka, iskunvaimentimet ja varaosat. Avoinna ma–pe 8–16.',
      nav: { label: 'Etusivu', order: 0 },
      jsonLd: (ctx) => [...openingHoursLd(ctx), faqJsonLd(faqs.general)],
    },
    {
      id: 'services',
      path: '/palvelut',
      title: 'Palvelut – perämoottorit, moottorikelkat ja varaosat',
      description:
        'Perämoottorien ja moottorikelkkojen huolto, iskunvaimentimet, Rotax E-TEC -avainohjelmointi ja varaosat Joensuussa. Katso palvelut ja hinnat.',
      nav: { label: 'Palvelut', order: 10 },
    },
    {
      id: 'service-outboards',
      path: '/palvelut/peramoottorit',
      title: 'Perämoottorin huolto ja korjaus Joensuussa',
      description:
        'Honda-, Suzuki-, Yamaha- ja Mercury-perämoottorien kausihuollot, ECM-diagnostiikka, korjaukset, asennukset ja luovutushuollot Joensuussa.',
      breadcrumbLabel: 'Perämoottorit',
      jsonLd: serviceLd('service-outboards'),
    },
    {
      id: 'service-snowmobiles',
      path: '/palvelut/moottorikelkat',
      title: 'Moottorikelkan huolto ja varaosat Joensuussa',
      description:
        'Moottorikelkkojen huolto ja korjaus, iskunvaimentimet ja BRP-varaosat Joensuussa. Lynx ja Ski-Doo tuttuja: jälleenmyyjänä vuosina 1987–2022.',
      breadcrumbLabel: 'Moottorikelkat',
      jsonLd: serviceLd('service-snowmobiles'),
    },
    {
      id: 'service-shocks',
      path: '/palvelut/iskunvaimentimet',
      title: 'Iskunvaimentimien huolto, säätö ja korjaus',
      description:
        'Iskunvaimentimien huollot, säädöt ja korjaukset Joensuussa alkaen 50 € kappaleelta. Hyttimotors, Wahlforssinkatu 1. Kysy omasta vaimentimestasi.',
      breadcrumbLabel: 'Iskunvaimentimet',
      jsonLd: serviceLd('service-shocks'),
    },
    {
      id: 'service-ecu',
      path: '/palvelut/ecu-avainohjelmointi',
      title: 'Rotax E-TEC -ECU:n avainohjelmointi postitse',
      description:
        'Uusi avain irralliseen Rotax 600/800 E-TEC -ohjausyksikköön: lähetä ECU Hyttimotorsille. Ohjelmointi 80 € + avaimen hinta + lähetyskulut.',
      breadcrumbLabel: 'ECU-avainohjelmointi',
      jsonLd: serviceLd('service-ecu'),
    },
    {
      id: 'parts',
      path: '/varaosat',
      title: 'Varaosat ja tarvikkeet – Honda, Suzuki, Yamaha ja BRP',
      description:
        'Honda- ja Suzuki-perämoottorien osat, Yamahan alkuperäiset varaosat sekä BRP:n Lynx- ja Ski-Doo-osia varastosta. Kysy osanumerolla Joensuusta.',
      nav: { label: 'Varaosat', order: 20 },
    },
    {
      id: 'for-sale',
      path: '/myytavat',
      title: 'Myytävät osat ja tarjoukset',
      description:
        'Myytävät kelkan- ja perämoottorinosat, peräkotelot, iskunvaimentimet ja mönkijävarusteet osanumeroineen ja hintoineen. Hyttimotors, Joensuu.',
      nav: { label: 'Myytävät', order: 30 },
    },
    {
      id: 'company',
      path: '/yritys',
      title: 'Yritys ja korjaamo – kelkkojen parissa vuodesta 1987',
      description:
        'Hyttimotors Ky on joensuulainen perämoottori- ja moottorikelkkakorjaamo. Nordtrackin, Bombardierin ja BRP:n jälleenmyyjä 1987–2022.',
      nav: { label: 'Yritys', order: 40 },
    },
    {
      id: 'contact',
      path: '/yhteystiedot',
      title: 'Yhteystiedot ja huoltopyyntö',
      description:
        'Soita 050 441 2093 tai jätä huoltopyyntö. Hyttimotors, Wahlforssinkatu 1, 80100 Joensuu. Avoinna maanantaista perjantaihin klo 8–16.',
      nav: { label: 'Yhteystiedot', order: 50 },
      sections: [{ id: 'huoltopyynto', label: 'Huoltopyyntö' }],
    },
    {
      id: 'notFound',
      path: '/404',
      kind: 'notFound',
      title: 'Sivua ei löytynyt',
      description: 'Hakemaasi sivua ei löytynyt. Palaa etusivulle, katso palvelut tai soita Hyttimotorsille numeroon 050 441 2093.',
    },
  ],
  site,
)
