import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router'
import { DemoNotice } from '../../core/demo/DemoNotice'
import { EmailLink, ExternalLink, PhoneLink } from '../../core/media/links'
import { useMainNav } from '../../core/routing/hooks'
import { company } from '../../data/company'
import { services } from '../../data/services'
import { Logo } from '../brand/Logo'

export function Footer() {
  const nav = useMainNav()
  return (
    <footer className="on-dark bg-oil text-white">
      <div className="gauge mx-auto max-w-[1360px] px-4 text-white sm:px-6 lg:px-10" aria-hidden="true" />
      <div className="mx-auto grid max-w-[1360px] gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_0.8fr_1fr] lg:px-10">
        <div className="max-w-sm">
          <Logo decorative className="h-12 w-auto" />
          <p className="mt-6 text-chrome">
            Perämoottorien ja moottorikelkkojen huoltokorjaamo Joensuussa. Varaosat ja tarvikkeet Hondalle, Suzukille ja Yamahalle – ja BRP-osia varastosta.
          </p>
        </div>

        <div>
          <h2 className="eyebrow text-chrome">Yhteystiedot</h2>
          <ul className="mt-5 space-y-3">
            <li className="flex gap-3">
              <Phone aria-hidden="true" className="mt-1 size-4 shrink-0 text-spark" />
              <PhoneLink phone={company.phone} location="footer" className="mono tabular text-lg font-medium hover:text-ember" />
            </li>
            <li className="flex gap-3">
              <Mail aria-hidden="true" className="mt-1 size-4 shrink-0 text-spark" />
              <EmailLink email={company.email} location="footer" className="break-all hover:text-ember" />
            </li>
            <li className="flex gap-3">
              <MapPin aria-hidden="true" className="mt-1 size-4 shrink-0 text-spark" />
              <span>
                {company.street}
                <br />
                {company.postalCode} {company.city}
                <br />
                <ExternalLink href={company.directionsUrl} className="text-sm text-chrome underline underline-offset-4 hover:text-white">
                  Reittiohjeet
                </ExternalLink>
              </span>
            </li>
            <li className="flex gap-3">
              <Clock aria-hidden="true" className="mt-1 size-4 shrink-0 text-spark" />
              <span>Avoinna {company.hoursShort}</span>
            </li>
          </ul>
        </div>

        <nav aria-label="Alatunnisteen sivuvalikko">
          <h2 className="eyebrow text-chrome">Sivut</h2>
          <ul className="mt-5 space-y-2">
            {nav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="hover:text-ember">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Palvelut">
          <h2 className="eyebrow text-chrome">Palvelut</h2>
          <ul className="mt-5 space-y-2">
            {services.map((s) => (
              <li key={s.id}>
                <Link to={s.path} className="hover:text-ember">
                  {s.name}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/varaosat" className="hover:text-ember">
                Varaosat ja tarvikkeet
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-3 px-4 py-6 text-sm text-chrome sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <p>
            © {company.legalName} · Y-tunnus {company.businessId}
          </p>
          <DemoNotice className="text-chrome [&_strong]:font-semibold [&_strong]:text-white">
            – Hades Designin uudistusehdotus. Ei yrityksen virallinen verkkosivusto.
          </DemoNotice>
        </div>
      </div>
    </footer>
  )
}
