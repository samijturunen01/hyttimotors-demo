import { Link } from 'react-router'
import { CallButton, Container, Eyebrow, InquiryButton } from '../components/ui'

const links = [
  { to: '/palvelut', label: 'Palvelut' },
  { to: '/palvelut/peramoottorit', label: 'Perämoottorien huolto' },
  { to: '/palvelut/moottorikelkat', label: 'Moottorikelkkojen huolto' },
  { to: '/varaosat', label: 'Varaosat' },
  { to: '/myytavat', label: 'Myytävät' },
  { to: '/yhteystiedot', label: 'Yhteystiedot' },
]

export function NotFoundPage() {
  return (
    <section className="on-dark relative overflow-hidden bg-oil text-white">
      <Container className="cq grid gap-12 py-16 sm:py-24 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <Eyebrow className="text-spark">Virhe 404</Eyebrow>
          <h1 className="display display-xl mt-4 max-w-[14ch]">Tämä sivu jäi talviteloille.</h1>
          <p className="lead mt-5 max-w-[50ch] text-white/80">
            Hakemaasi sivua ei löytynyt – se on ehkä siirtynyt uuteen osoitteeseen. Valitse alta, mitä etsit, tai palaa etusivulle.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link to="/" className="btn btn-primary">
              Etusivulle
            </Link>
            <CallButton location="404" />
          </div>
        </div>
        <nav aria-label="Suosittuja sivuja">
          <ul className="border-t border-white/15">
            {links.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="flex items-center justify-between border-b border-white/15 py-4 text-lg font-semibold hover:text-ember">
                  {l.label}
                  <span aria-hidden="true" className="wing-mark text-[0.55rem]" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <InquiryButton location="404" />
          </div>
        </nav>
      </Container>
    </section>
  )
}
