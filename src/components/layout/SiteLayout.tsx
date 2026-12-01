import { useRef } from 'react'
import { Outlet } from 'react-router'
import { Main, SkipLink } from '../../core/a11y/landmarks'
import { useReveal } from '../../hooks/useReveal'
import { Footer } from './Footer'
import { Header } from './Header'

export function SiteLayout() {
  const content = useRef<HTMLDivElement>(null)
  useReveal(content)
  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <SkipLink>Siirry sisältöön</SkipLink>
      <Header />
      <Main className="flex-1">
        <div ref={content}>
          <Outlet />
        </div>
      </Main>
      <Footer />
    </div>
  )
}
