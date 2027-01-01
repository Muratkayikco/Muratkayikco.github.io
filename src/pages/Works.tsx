import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { useLocation } from 'wouter'
import { useT } from '@/i18n'
import { areaPath, type Route } from '@/lib/routes'
import { cn, mod } from '@/lib/utils'
import { AREAS } from '@/lib/works'
import { useUi } from '@/store/ui'
import { Card } from '@/components/ui/Card'
import { Carousel } from '@/components/ui/Carousel'
import { Markdown } from '@/components/ui/Markdown'
import { PageTitle } from '@/components/ui/PageTitle'
import { ProjectList } from '@/components/ui/ProjectList'

export function Works({ route }: { route: Route }) {
  const t = useT()
  const calm = useReducedMotion()
  const [, navigate] = useLocation()
  const areas = AREAS[route.lang]
  const areaId = route.area?.id
  const fromRoute = areas.findIndex((a) => a.id === areaId)
  const lastIndex = useUi((s) => s.workIndex)
  const setLastIndex = useUi((s) => s.setWorkIndex)
  const current = fromRoute >= 0 ? fromRoute : Math.min(lastIndex, areas.length - 1)

  /* Adres bir işi gösteriyorsa açıklaması açık gelir. Kart çevrilince açık/kapalı hali korunur. */
  const [open, setOpen] = useState(!!areaId)
  const turnedTo = useRef<string | null>(null)
  const [seenId, setSeenId] = useState(areaId)
  if (seenId !== areaId) {
    setSeenId(areaId)
    if (turnedTo.current !== areaId) setOpen(!!areaId)
    turnedTo.current = null
  }
  useEffect(() => setLastIndex(current), [current, setLastIndex])

  /* Açılmış yazılar sayfada kalır, böylece rapor her dönüşte yeniden yüklenmez */
  const [visited, setVisited] = useState<string[]>([])
  const currentId = areas[current].id
  const mounted = open && !visited.includes(currentId) ? [...visited, currentId] : visited
  if (mounted !== visited) setVisited(mounted)

  const position = useRef(current)
  position.current = current
  const turn = (steps: number) => {
    const index = mod(position.current + steps, areas.length)
    position.current = index
    turnedTo.current = areas[index].id
    navigate(areaPath(areas[index]) + location.search, { replace: true })
  }

  const description = useRef<HTMLDivElement>(null)
  const scrollWhenOpen = useRef(false)
  useEffect(() => {
    if (!scrollWhenOpen.current) return
    scrollWhenOpen.current = false
    if (open) description.current?.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' })
  })
  const select = (index: number) => {
    scrollWhenOpen.current = true
    if (index === current) return setOpen(!open)
    setOpen(true)
    turn(index - current)
  }

  return (
    <section>
      <PageTitle className="mb-0 text-[clamp(1.8rem,3.2vw,2.5rem)]/[1.05]">{t('nav.works')}</PageTitle>
      <Carousel areas={areas} current={current} open={open} onTurn={turn} onSelect={select} />
      {!open && <p className="mt-2.5 text-center text-[.98rem] text-body">{t('works.hint')}</p>}
      <div id="aciklama" ref={description} hidden={!open} className="scroll-mt-[100px] scroll-mb-[84px]">
        <Card className="mx-auto mt-7 max-w-[72rem]">
          {areas.map((area, i) =>
            mounted.includes(area.id) ? (
              <article key={area.id} className={cn(i !== current && 'hidden')}>
                <Markdown>{area.body}</Markdown>
                <ProjectList area={area} color={i} />
              </article>
            ) : null,
          )}
        </Card>
      </div>
    </section>
  )
}
