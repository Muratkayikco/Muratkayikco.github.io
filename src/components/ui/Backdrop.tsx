import { lazy, Suspense, useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { cn } from '@/lib/utils'
import { useUi } from '@/store/ui'
import { DotField } from './DotField'

/** Her arka planın ekranda kaldığı süre ve birinden ötekine geçiş süresi, saniye */
const STAY = 12
const FADE = 1.6
/** Çok keskin ekranlarda cihazı yormamak için */
const MAX_RATIO = 1.5

const LightTunnel = lazy(() => import('./backgrounds/LightTunnel'))
const Lightfall = lazy(() => import('./backgrounds/Lightfall'))
const FloatingLines = lazy(() => import('./backgrounds/FloatingLines'))
const SideRays = lazy(() => import('./backgrounds/SideRays'))

/** Sırayı değiştirmek ya da birini çıkarmak için bu listeyi düzenle */
const BACKGROUNDS: ((props: { ratio: number }) => React.JSX.Element)[] = [
  /* Tıklayınca tünelden ışık halkası geçer */
  ({ ratio }) => <LightTunnel dpr={ratio} />,
  /* Basılı tutunca ışıklar hızlanır */
  ({ ratio }) => <Lightfall dpr={ratio} />,
  /* Tıklayınca çizgiler girdap gibi döner */
  ({ ratio }) => <FloatingLines dpr={ratio} />,
  /* Işınlar fareyi izler */
  ({ ratio }) => <SideRays maxDevicePixelRatio={ratio} />,
]

function Layer({ index, active }: { index: number; active: boolean }) {
  const Background = BACKGROUNDS[index]
  /* Sırası geçen arka plan gizlenince kendini durdurur, sırası gelince kaldığı yerden sürer */
  const [asleep, setAsleep] = useState(false)
  if (active && asleep) setAsleep(false)
  return (
    <m.div
      hidden={asleep}
      initial={{ opacity: 0 }}
      animate={{ opacity: active ? 1 : 0 }}
      transition={{ duration: FADE, ease: 'easeInOut' }}
      onAnimationComplete={() => !active && setAsleep(true)}
      className="absolute inset-0"
    >
      <Suspense>
        <Background ratio={Math.min(devicePixelRatio || 1, MAX_RATIO)} />
      </Suspense>
    </m.div>
  )
}

function supportsWebgl2() {
  const gl = document.createElement('canvas').getContext('webgl2')
  gl?.getExtension('WEBGL_lose_context')?.loseContext()
  return !!gl
}

/** Sırayla değişen hareketli arka planlar */
export function Backdrop() {
  const calm = useReducedMotion()
  const [ready, setReady] = useState<boolean | null>(null)
  const index = useUi((s) => s.backgroundIndex)
  const setIndex = useUi((s) => s.setBackgroundIndex)
  const [opened, setOpened] = useState([index])
  if (!opened.includes(index)) setOpened([...opened, index])

  useEffect(() => setReady(supportsWebgl2()), [])

  useEffect(() => {
    if (!ready || calm) return
    let timer = 0
    const next = () => {
      if (document.hidden) document.addEventListener('visibilitychange', next, { once: true })
      else setIndex((index + 1) % BACKGROUNDS.length)
    }
    timer = window.setTimeout(next, STAY * 1000)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', next)
    }
  }, [ready, calm, index, setIndex])

  if (ready === null) return null
  /* Hareketi azaltan ya da desteklemeyen cihazlarda sade noktalı yüzey kalır */
  if (calm || !ready) return <DotField />
  return (
    /* Sadece panellerin kapatmadığı alan: altta 60px, solda 264px, telefonda üstte 88px panel var */
    <div aria-hidden="true" className="pointer-events-none fixed top-[88px] right-0 bottom-[60px] left-0 -z-1 nav:top-0 nav:left-[264px]">
      {opened.map((i) => (
        <Layer key={i} index={i} active={i === index} />
      ))}
      {/* Yazılar okunsun diye sol taraf karartılır, sağdaki boş alan açık kalır */}
      <div className={cn('absolute inset-0 bg-black/65', 'nav:bg-transparent nav:bg-[linear-gradient(90deg,rgb(0_0_0/.74)_0%,rgb(0_0_0/.66)_55%,rgb(0_0_0/.1)_85%)]')} />
    </div>
  )
}
