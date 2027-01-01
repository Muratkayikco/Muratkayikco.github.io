import { useEffect, useRef } from 'react'
import { useAnimationFrame, useReducedMotion } from 'motion/react'
import { accent } from '@/lib/accent'

/** Yuvarlak bir yüzeye dizilmiş noktalar: [x, z, merkeze uzaklık] */
const N = 27
const DOTS: [number, number, number][] = []
for (let i = -N; i <= N; i++)
  for (let j = -N; j <= N; j++) {
    const d = Math.hypot(i, j) / N
    if (d <= 1) DOTS.push([i / N, j / N, d])
  }
const SIDE = 264

const channels = (c: string) =>
  c[0] === '#' ? [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)) : (c.match(/[\d.]+/g) ?? []).slice(0, 3).map(Number)

/** Hareketli arka plan: yavaşça dönen, dalgalanan ve aşağı yukarı süzülen nokta yüzeyi */
export function DotField() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const calm = useReducedMotion()
  const s = useRef({ t: 8, last: 0, w: 0, h: 0, rgb: [255, 138, 31] }).current

  const draw = () => {
    const ctx = canvas.current?.getContext('2d')
    if (!ctx) return
    const { t, w, h } = s
    const narrow = w <= 820
    const left = narrow ? 0 : SIDE
    const room = w - left
    channels(accent.get()).forEach((v, i) => (s.rgb[i] += (v - s.rgb[i]) * 0.04))
    ctx.clearRect(0, 0, w, h)
    ctx.fillStyle = `rgb(${s.rgb.map(Math.round)})`
    const cos = Math.cos(t * 0.1)
    const sin = Math.sin(t * 0.1)
    const radius = Math.max(room * 0.72, h * 0.75)
    const cx = left + room * 0.56
    const cy = h * 0.66 + Math.sin(t * 0.32) * h * 0.05
    const strength = narrow ? 0.42 : 0.45
    for (const [x0, z0, d] of DOTS) {
      const x = x0 * cos - z0 * sin
      const z = x0 * sin + z0 * cos
      const wave = Math.sin(x0 * 5 + t * 0.55) * 0.6 + Math.cos(z0 * 4.2 - t * 0.42) * 0.6 + Math.sin(d * 8 - t * 0.7) * 0.35
      const near = 1 / (1.75 + z)
      const px = cx + x * radius * near * 1.5
      const py = cy + (0.42 - z * 0.42) * radius * near * 0.9 - radius * 0.3 - wave * 0.095 * radius * near * 1.5
      if (px < left || px > w || py < 0 || py > h) continue
      /* Yazıların arkasında sönük, sağdaki boş alanda belirgin */
      const clear = narrow ? 1 : 0.8 + 2.4 * Math.max(0, Math.min(1, (px - left - room * 0.6) / (room * 0.32)))
      ctx.globalAlpha = Math.min(0.95, clear * strength * (1 - d * d) * (0.35 + (0.3 * (wave + 1.5)) / 1.5) * Math.min(1, near * 1.3))
      ctx.beginPath()
      ctx.arc(px, py, near * (narrow ? 1.9 : 2.8), 0, 6.283)
      ctx.fill()
    }
  }

  useEffect(() => {
    const resize = () => {
      const el = canvas.current!
      const k = Math.min(devicePixelRatio || 1, 2)
      s.w = innerWidth
      s.h = innerHeight
      el.width = s.w * k
      el.height = s.h * k
      el.getContext('2d')?.setTransform(k, 0, 0, k, 0, 0)
      draw()
    }
    resize()
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])

  useAnimationFrame((time) => {
    if (calm || time - s.last < 32) return
    s.t += Math.min(time - s.last, 100) / 1000
    s.last = time
    draw()
  })

  return <canvas ref={canvas} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-1 size-full" />
}
