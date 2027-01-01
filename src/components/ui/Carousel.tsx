import { useEffect, useRef, useState } from 'react'
import { animate, useMotionValue, useReducedMotion, useTransform, type MotionValue } from 'motion/react'
import * as m from 'motion/react-m'
import { useT } from '@/i18n'
import type { Area } from '@/lib/works'
import { cn, mod } from '@/lib/utils'
import { Button } from './Button'
import { Icon } from './Icon'
import { WorkCover } from './WorkCover'

type Props = {
  areas: Area[]
  current: number
  open: boolean
  onTurn: (steps: number) => void
  onSelect: (index: number) => void
}

/** Ortadaki karta uzaklık, en kısa yönden */
const wrap = (v: number, n: number) => v - n * Math.round(v / n)

function WorkCard({ area, index, count, pos, ...rest }: {
  area: Area; index: number; count: number; pos: MotionValue<number>
  current: boolean; open: boolean; onClick: () => void
}) {
  const { current, open, onClick } = rest
  const offset = useTransform(pos, (p) => wrap(index - p, count))
  const transform = useTransform(
    offset,
    (o) => `translateX(-50%) translateX(calc(${o} * min(36cqw, 78%))) translateZ(${-Math.abs(o) * 300}px) rotateY(${-o * 32}deg)`,
  )
  const zIndex = useTransform(offset, (o) => 100 - Math.round(Math.abs(o) * 10))
  const opacity = useTransform(offset, (o) => Math.max(0, Math.min(1, (1.5 - Math.abs(o)) * 4)))
  const shade = useTransform(offset, (o) => Math.min(Math.abs(o), 1) * 0.6)
  return (
    <m.button
      type="button"
      aria-label={area.title}
      aria-controls="aciklama"
      aria-expanded={current && open}
      tabIndex={current ? 0 : -1}
      onClick={onClick}
      style={{ transform, zIndex, opacity }}
      className={cn(
        'absolute top-[7%] left-1/2 aspect-[16/10] h-[86%] max-w-[84%] cursor-pointer overflow-hidden rounded-3xl bg-[#111]',
        'focus-visible:outline-3',
        'max-xl:top-1/2 max-xl:h-auto max-xl:w-[min(84%,calc(clamp(250px,48dvh,500px)*1.376))] max-xl:[translate:0_-50%]',
        'max-nav:w-[84%]',
      )}
    >
      <WorkCover id={area.id} title={area.title} cover={area.cover} color={index} />
      <m.span className="absolute inset-0 bg-black" style={{ opacity: shade }} />
    </m.button>
  )
}

/** Tekerlek, kaydırma, ok tuşları ve düğmelerle dönen kartlar */
export function Carousel({ areas, current, open, onTurn, onSelect }: Props) {
  const t = useT()
  const count = areas.length
  const calm = useReducedMotion()
  const stage = useRef<HTMLDivElement>(null)
  const pos = useMotionValue(current)
  const goal = useRef(current)
  const dragged = useRef(false)
  const [dragging, setDragging] = useState(false)
  const turn = useRef(onTurn)
  turn.current = onTurn

  /* Her zaman en kısa yönden döner */
  useEffect(() => {
    const steps = Math.round(wrap(current - goal.current, count))
    if (!steps) return
    goal.current += steps
    const run = animate(pos, goal.current, calm ? { duration: 0 } : { type: 'spring', bounce: 0, visualDuration: 0.4 })
    return () => run.stop()
  }, [current, count, calm, pos])

  /* Tekerlek: sayfayı kaydırmadan kartı çevirir */
  useEffect(() => {
    const el = stage.current!
    let sum = 0, lastWheel = 0, lastTurn = 0
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return
      e.preventDefault()
      const now = Date.now()
      let d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX
      if (e.deltaMode) d *= 40
      if (now - lastWheel > 200) sum = 0
      lastWheel = now
      if (now - lastTurn < 280) return
      sum += d
      if (Math.abs(sum) >= 40) {
        turn.current(sum > 0 ? 1 : -1)
        sum = 0
        lastTurn = now
      }
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [])

  /* Parmakla ya da fareyle sürükleme */
  useEffect(() => {
    const el = stage.current!
    let start: number | null = null
    const down = (e: PointerEvent) => {
      start = e.clientX
      dragged.current = false
    }
    const move = (e: PointerEvent) => {
      if (start === null) return
      const d = e.clientX - start
      if (Math.abs(d) <= 45) return
      turn.current(d < 0 ? 1 : -1)
      start = e.clientX
      dragged.current = true
      setDragging(true)
    }
    const drop = () => {
      start = null
      setDragging(false)
    }
    el.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', drop)
    window.addEventListener('pointercancel', drop)
    return () => {
      el.removeEventListener('pointerdown', down)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', drop)
      window.removeEventListener('pointercancel', drop)
    }
  }, [])

  return (
    <>
      <div
        ref={stage}
        onKeyDown={(e) => {
          const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
          if (!d) return
          e.preventDefault()
          onTurn(d)
          stage.current!.querySelectorAll('button')[mod(current + d, count)].focus({ preventScroll: true })
        }}
        className={cn(
          'relative mt-3 h-[clamp(250px,48dvh,500px)] touch-pan-y overflow-hidden select-none [perspective:1300px]',
          'max-xl:h-[clamp(220px,min(48dvh,44vw),500px)] max-nav:h-[clamp(220px,62vw,420px)]',
          dragging ? 'cursor-grabbing' : 'cursor-grab',
        )}
        style={{ containerType: 'inline-size' }}
      >
        {areas.map((area, i) => (
          <WorkCard
            key={area.id}
            area={area}
            index={i}
            count={count}
            pos={pos}
            current={i === current}
            open={open}
            onClick={() => !dragged.current && onSelect(i)}
          />
        ))}
      </div>
      <div className="mt-3 flex items-center justify-center gap-5">
        <Button variant="round" aria-label={t('works.previous')} onClick={() => onTurn(-1)}>
          <Icon name="left" />
        </Button>
        <h2 aria-live="polite" className="min-w-[min(15em,52vw)] text-center font-display text-[clamp(1.2rem,2.4vw,1.6rem)]/[1.25] font-[650]">
          {areas[current].title}
        </h2>
        <Button variant="round" aria-label={t('works.next')} onClick={() => onTurn(1)}>
          <Icon name="right" />
        </Button>
      </div>
    </>
  )
}
