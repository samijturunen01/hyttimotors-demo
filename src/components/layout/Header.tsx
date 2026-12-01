import { Menu, Phone, X } from 'lucide-react'
import { useRef } from 'react'
import { Link } from 'react-router'
import { PhoneLink, ctaClick } from '../../core/media/links'
import { useCurrentRoute, useMainNav } from '../../core/routing/hooks'
import { HomeLink, NavItemLink } from '../../core/routing/links'
import { useDisclosure } from '../../core/routing/useDisclosure'
import { useStickyHeaderOffset } from '../../core/routing/useStickyHeaderOffset'
import { company } from '../../data/company'
import { useHeroLogoVisible } from '../../lib/heroLogo'
import { Logo } from '../brand/Logo'

const desktopLink = ({ isActive }: { isActive: boolean }) =>
  `relative block px-2.5 py-2 text-[0.95rem] font-semibold tracking-[0.01em] transition-colors xl:px-3.5 ${
    isActive
      ? 'text-white after:absolute after:inset-x-2.5 after:-bottom-0.5 after:h-[3px] after:bg-ignition xl:after:inset-x-3.5'
      : 'text-white/75 hover:text-white'
  }`

const mobileLink = ({ isActive }: { isActive: boolean }) =>
  `flex items-center justify-between gap-4 border-b border-white/10 py-4 text-[1.45rem] font-bold [font-stretch:110%] ${
    isActive ? 'text-white' : 'text-white/80'
  }`

export function Header() {
  const header = useRef<HTMLElement>(null)
  useStickyHeaderOffset(header)
  const nav = useMainNav()
  const menu = useDisclosure()
  const route = useCurrentRoute()
  const heroLogoVisible = useHeroLogoVisible()
  const hideLogo = route.id === 'home' && heroLogoVisible && !menu.open

  return (
    <header ref={header} className="on-dark sticky top-0 z-50 border-b border-white/10 bg-oil/95 text-white backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-4 px-4 sm:px-6 lg:h-[76px] lg:px-10">
        <HomeLink className="header-logo -my-1 block shrink-0 py-1" data-hidden={hideLogo ? 'true' : 'false'}>
          <Logo decorative className="h-9 w-auto sm:h-10 lg:h-11" />
        </HomeLink>

        <nav aria-label="Päävalikko" data-nav="main" className="hidden lg:block">
          <ul className="flex items-center">
            {nav.map((item) => (
              <li key={item.to}>
                <NavItemLink item={item} className={desktopLink} />
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <PhoneLink
            phone={company.phone}
            location="header"
            className="btn btn-primary min-h-11 gap-2 px-3 text-[0.95rem] sm:px-4"
            aria-label={`Soita ${company.phone}`}
          >
            <Phone aria-hidden="true" className="size-[18px]" strokeWidth={2.4} />
            <span className="hidden sm:inline mono tabular font-medium">{company.phone}</span>
          </PhoneLink>
          <button
            {...menu.buttonProps}
            className="inline-flex min-h-11 items-center gap-2 rounded-[2px] border border-white/30 px-3 font-semibold text-white hover:border-white lg:hidden"
          >
            {menu.open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
            <span>{menu.open ? 'Sulje' : 'Valikko'}</span>
          </button>
        </div>
      </div>

      <nav {...menu.panelProps} aria-label="Mobiilivalikko" data-nav="mobile" className="max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-white/10 bg-oil lg:hidden">
        <div className="mx-auto max-w-[1360px] px-4 pb-8 pt-2 sm:px-6">
          <ul>
            {nav.map((item) => (
              <li key={item.to}>
                <NavItemLink item={item} className={mobileLink}>
                  {item.label}
                  <span aria-hidden="true" className="wing-mark text-[0.6rem] opacity-80" />
                </NavItemLink>
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-3">
            <Link to="/yhteystiedot#huoltopyynto" className="btn btn-primary w-full" onClick={ctaClick('mobile_menu', 'huoltopyynto')}>
              Jätä huoltopyyntö
            </Link>
            <p className="text-sm text-chrome">
              {company.street}, {company.city} · avoinna {company.hoursShort}
            </p>
          </div>
        </div>
      </nav>
    </header>
  )
}
