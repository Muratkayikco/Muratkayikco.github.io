import { useEffect, type ReactNode } from 'react'
import type { Route } from '@/lib/routes'
import { useUi } from '@/store/ui'
import { DotField } from '@/components/ui/DotField'
import { Footer } from './Footer'
import { Header } from './Header'
import { Sidebar } from './Sidebar'

export function Layout({ route, children }: { route: Route; children: ReactNode }) {
  const { menuOpen, setMenuOpen } = useUi()
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setMenuOpen(false)
      document.getElementById('menu')?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen, setMenuOpen])

  return (
    <div
      className={
        'grid min-h-dvh [grid-template:"side_head"_104px_"side_main"_1fr_"foot_foot"_auto/264px_minmax(0,1fr)] ' +
        'max-nav:[grid-template:"head"_88px_"main"_1fr_"foot"_auto/minmax(0,1fr)]'
      }
    >
      <DotField />
      <Header showIdentity={route.page === 'works'} />
      <Sidebar route={route} />
      <main onClick={() => setMenuOpen(false)} className="px-[clamp(20px,6vw,88px)] pt-[clamp(16px,4vw,48px)] pb-[72px] [grid-area:main]">
        {children}
      </main>
      <Footer />
    </div>
  )
}
