/**
 * PROJECT WIRING: the Hyttimotors layout, 404 page and route id → page component.
 */
import type { ComponentType } from 'react'
import { SiteLayout } from '../components/layout/SiteLayout'
import { CompanyPage } from '../pages/Company'
import { ContactPage } from '../pages/Contact'
import { ForSalePage } from '../pages/ForSale'
import { HomePage } from '../pages/Home'
import { NotFoundPage as NotFound } from '../pages/NotFound'
import { PartsPage } from '../pages/Parts'
import { EcuPage } from '../pages/ServiceEcu'
import { OutboardsPage } from '../pages/ServiceOutboards'
import { ServicesPage } from '../pages/Services'
import { ShocksPage } from '../pages/ServiceShocks'
import { SnowmobilesPage } from '../pages/ServiceSnowmobiles'

export const Layout: ComponentType = SiteLayout
export const NotFoundPage: ComponentType = NotFound

/** Route id → page component (every page route needs one). */
export const pages: Record<string, ComponentType> = {
  home: HomePage,
  services: ServicesPage,
  'service-outboards': OutboardsPage,
  'service-snowmobiles': SnowmobilesPage,
  'service-shocks': ShocksPage,
  'service-ecu': EcuPage,
  parts: PartsPage,
  'for-sale': ForSalePage,
  company: CompanyPage,
  contact: ContactPage,
}
