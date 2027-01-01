import { useEffect } from 'react'
import { animate, useMotionValue, useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { Link } from 'wouter'
import { useT } from '@/i18n'
import { areaPath, pathOf, type Page, type Route } from '@/lib/routes'
import { AREAS } from '@/lib/works'
import { cn } from '@/lib/utils'
import { useUi } from '@/store/ui'
import { LangSwitch } from './LangSwitch'

const PAGES: Page[] = ['home', 'about', 'works', 'certificates', 'contact']

function Item({ href, current, sub, children }: { href: string; current: boolean; sub?: boolean; children: string }) {
  const close = useUi((s) => s.setMenuOpen)
  return (
    <Link
      href={href}
      aria-current={current ? 'page' : undefined}
      onClick={() => close(false)}
      className={cn(
        'block border-l-4 border-transparent py-3.5 pr-6 pl-7 font-display text-[1.1rem]/[1.3] font-[550] text-soft hover:text-text focus-visible:-outline-offset-3',
        sub && 'py-[9px] pr-5 pl-11 font-body text-[.98rem]/[1.35] font-medium',
        current && 'border-mark text-text',
      )}
    >
      {children}
    </Link>
  )
}

export function Sidebar({ route }: { route: Route }) {
  const t = useT()
  const calm = useReducedMotion()
  const menuOpen = useUi((s) => s.menuOpen)
  const areas = AREAS[route.lang]
  const inWorks = route.page === 'works'

  /* Telefonda soldan kayarak açılır */
  const x = useMotionValue('-100%')
  useEffect(() => {
    const run = animate(x, menuOpen ? '0%' : '-100%', { duration: calm ? 0 : 0.2, ease: 'easeOut' })
    return () => run.stop()
  }, [menuOpen, calm, x])

  return (
    <m.div
      id="panel"
      style={{ '--drawer': x } as object}
      className={cn(
        'sticky top-0 flex h-[calc(100dvh-60px)] flex-col justify-between overflow-y-auto border-r border-line bg-black pt-10 pb-7 [grid-area:side]',
        'max-nav:fixed max-nav:top-[88px] max-nav:bottom-[60px] max-nav:left-0 max-nav:z-4 max-nav:h-auto max-nav:w-[min(280px,82vw)] max-nav:[transform:translateX(var(--drawer))] max-nav:border-t max-nav:pt-4',
        'max-nav:transition-[visibility] max-nav:duration-200',
        !menuOpen && 'max-nav:invisible',
      )}
    >
      <nav aria-label={t('nav.label')}>
        <ul>
          {PAGES.map((page) => (
            <li key={page}>
              <Item href={pathOf(route.lang, page)} current={route.page === page && !route.area}>
                {t(`nav.${page}`)}
              </Item>
              {page === 'works' && (
                <m.ul
                  initial={false}
                  animate={inWorks ? { height: 'auto', visibility: 'visible' } : { height: 0, transitionEnd: { visibility: 'hidden' } }}
                  transition={{ duration: calm ? 0 : 0.25, ease: 'easeInOut', visibility: { duration: 0 } }}
                  className="overflow-hidden"
                >
                  {areas.map((area) => (
                    <li key={area.id} className="last:pb-2.5">
                      <Item sub href={areaPath(area)} current={route.area?.id === area.id}>
                        {area.title}
                      </Item>
                    </li>
                  ))}
                </m.ul>
              )}
            </li>
          ))}
        </ul>
      </nav>
      <LangSwitch route={route} label={t('nav.language')} />
    </m.div>
  )
}
