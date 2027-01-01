import { useEffect, useMemo, useRef } from 'react'
import { domAnimation, LazyMotion } from 'motion/react'
import { useLocation } from 'wouter'
import { LangContext } from '@/i18n'
import { useAccentCycle } from '@/lib/accent'
import { countPage } from '@/lib/analytics'
import { resolve, type Route } from '@/lib/routes'
import { descriptionOf, titleOf } from '@/lib/seo'
import { SITE } from '@/lib/utils'
import { Layout } from '@/components/layout/Layout'
import { About } from '@/pages/About'
import { Certificates } from '@/pages/Certificates'
import { Contact } from '@/pages/Contact'
import { Home } from '@/pages/Home'
import { NotFound } from '@/pages/NotFound'
import { ProjectPage } from '@/pages/ProjectPage'
import { Works } from '@/pages/Works'

function Content({ route }: { route: Route }) {
  switch (route.page) {
    case 'home': return <Home />
    case 'about': return <About />
    case 'works':
      return route.area && route.project ? <ProjectPage area={route.area} project={route.project} /> : <Works route={route} />
    case 'certificates': return <Certificates />
    case 'contact': return <Contact />
    default: return <NotFound />
  }
}

export function App() {
  const [path] = useLocation()
  const route = useMemo(() => resolve(path), [path])
  useAccentCycle()

  /* Sekme başlığı ve dil, sayfa içinde gezinirken de güncellenir */
  useEffect(() => {
    document.documentElement.lang = route.lang
    document.title = titleOf(route)
    document.querySelector('meta[name=description]')?.setAttribute('content', descriptionOf(route))
    document.querySelector('link[rel=canonical]')?.setAttribute('href', SITE.url + path)
    countPage()
  }, [route, path])

  /* Başka bir sayfaya geçince yukarı çıkar ve başlığa odaklanır */
  const view = route.project ? `project/${route.project.id}` : route.page
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    window.scrollTo(0, 0)
    document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true })
  }, [view])

  return (
    <LangContext value={route.lang}>
      <LazyMotion features={domAnimation} strict>
        <Layout route={route}>
          <Content route={route} />
        </Layout>
      </LazyMotion>
    </LangContext>
  )
}
