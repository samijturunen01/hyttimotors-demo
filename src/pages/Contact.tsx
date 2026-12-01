import { ArrowDown } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import { SectionLink } from '../core/routing/links'
import { ContactFacts, LocationMap } from '../components/Contact'
import { InquiryForm } from '../components/InquiryForm'
import { Breadcrumbs, Container, Eyebrow } from '../components/ui'
import type { FormValues } from '../core/forms/types'
import { company } from '../data/company'
import { INQUIRY_TOPICS } from '../forms'

/**
 * Contact page. Links such as /yhteystiedot?aihe=varaosa&tuote=…#huoltopyynto preselect the topic
 * and product. The query is read after hydration (the prerendered HTML has no query), and the
 * form is remounted with those initial values – no hydration mismatch, no fake "form_start".
 */
export function ContactPage() {
  const [params] = useSearchParams()
  const [prefill, setPrefill] = useState<{ key: string; values: Partial<FormValues> }>({ key: 'empty', values: {} })

  useEffect(() => {
    const topic = params.get('aihe') ?? ''
    const product = (params.get('tuote') ?? '').slice(0, 160)
    const values: Partial<FormValues> = {}
    if (INQUIRY_TOPICS.some((t) => t.value === topic)) values.topic = topic
    if (product) {
      values.topic = 'varaosa'
      values.product = product
    }
    // A query-less navigation on this page (e.g. the "#huoltopyynto" link) keeps the form as is.
    if (!values.topic) return
    // Syncing from the URL is an external-system read; it runs once per query change.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPrefill({ key: `${values.topic ?? ''}|${values.product ?? ''}`, values })
  }, [params])

  return (
    <>
      <section className="on-dark bg-oil text-white" aria-labelledby="yhteys-otsikko">
        <Container className="grid gap-12 pb-14 pt-8 lg:grid-cols-[1fr_1.15fr] lg:gap-20 lg:pb-20 lg:pt-12">
          <div className="cq">
            <Breadcrumbs />
            <Eyebrow className="mt-8 text-spark">Yhteystiedot</Eyebrow>
            <h1 id="yhteys-otsikko" className="display display-lg mt-4 max-w-[16ch]">
              Ota yhteyttä tai jätä huoltopyyntö
            </h1>
            <p className="lead mt-5 max-w-[48ch] text-white/80">
              Soita arkisin klo 8–16 tai jätä huoltopyyntö lomakkeella. Kerro koneen merkki, malli ja mitä sille pitäisi tehdä.
            </p>
            <SectionLink to="#huoltopyynto" className="link-arrow mt-6 text-white">
              Siirry huoltopyyntölomakkeeseen
              <ArrowDown aria-hidden="true" className="size-4" strokeWidth={2.4} />
            </SectionLink>
            <ContactFacts className="mt-10" />
            <div className="mt-8 border border-white/10 p-5 text-sm text-white/80">
              <p className="font-semibold text-white">Laskutustiedot</p>
              <p className="mt-1">
                {company.legalName} · Y-tunnus {company.businessId}
                <br />
                {company.street}, {company.postalCode} {company.city}
              </p>
            </div>
          </div>

          <div id="huoltopyynto" className="scroll-mt-4 bg-paper p-5 text-ink sm:p-8 lg:p-10">
            <h2 id="huoltopyynto-otsikko" className="text-3xl font-extrabold [font-stretch:110%]">
              Huoltopyyntö
            </h2>
            <p className="mt-2 text-ink-soft">Huoltoa, varaosaa tai myytävää tuotetta koskevat kysymykset samalla lomakkeella.</p>
            <div className="mt-8">
              <InquiryForm key={prefill.key} initialValues={prefill.values} />
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-paper py-16 sm:py-24" aria-labelledby="sijainti">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
          <div className="cq">
            <Eyebrow className="text-ignition">Sijainti</Eyebrow>
            <h2 id="sijainti" className="display display-lg mt-4">
              Korjaamo Wahlforssinkadulla
            </h2>
            <p className="lead mt-5 max-w-[46ch] text-ink-soft">
              {company.street}, {company.postalCode} {company.city}. Avoinna maanantaista perjantaihin klo 8–16.
            </p>
          </div>
          <LocationMap />
        </Container>
      </section>
    </>
  )
}
