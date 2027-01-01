import { useEffect } from 'react'
import { animate, motionValue, useReducedMotion } from 'motion/react'
import { useUi } from '@/store/ui'

/** Sitenin renkleri. Sırası değişirse geçiş sırası da değişir. */
export const COLORS = ['#FF8A1F', '#FF6F61', '#F77FBE', '#B79CFF', '#62B6FF', '#2FD3C0', '#93DB5C', '#FFC72C']

/** O anki ana renk, hareketli arka plan da bunu izler */
export const accent = motionValue(COLORS[0])

const color = (index: number) => COLORS[index % COLORS.length]
const easeInOutQuad = (p: number) => (p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2)

/** 10 saniyede bir ana rengi soldan sağa süpürerek değiştirir. ?renk=hizli ile 5 saniyede bir. */
export function useAccentCycle() {
  const calm = useReducedMotion()
  useEffect(() => {
    const style = document.documentElement.style
    const set = (group: 'from' | 'to', i: number) => {
      style.setProperty(`--${group}`, color(i))
      /* Üç iş kartı aynı anda döner, her biri listedeki farklı bir renkte */
      style.setProperty(`--${group}2`, color(i + 3))
      style.setProperty(`--${group}3`, color(i + 5))
    }
    const wait = new URLSearchParams(location.search).get('renk') === 'hizli' ? 5000 : 10000
    let timer = 0
    let running: ReturnType<typeof animate>[] = []

    const settle = (i: number) => {
      set('from', i)
      set('to', i)
      style.setProperty('--sweep', '0%')
      style.setProperty('--mark', color(i))
      accent.set(color(i))
      useUi.getState().setColorIndex(i % COLORS.length)
      plan()
    }
    const change = () => {
      const next = useUi.getState().colorIndex + 1
      if (calm) return settle(next)
      set('to', next)
      running = [
        animate(accent, color(next), {
          duration: 2.2,
          ease: easeInOutQuad,
          onUpdate: (v) => style.setProperty('--mark', v),
        }),
        animate(0, 118, {
          duration: 2.2,
          ease: easeInOutQuad,
          onUpdate: (v) => style.setProperty('--sweep', `${v.toFixed(2)}%`),
          onComplete: () => settle(next),
        }),
      ]
    }
    const whenVisible = () => {
      if (document.hidden) return
      document.removeEventListener('visibilitychange', whenVisible)
      change()
    }
    const plan = () => {
      timer = window.setTimeout(() => {
        if (document.hidden) document.addEventListener('visibilitychange', whenVisible)
        else change()
      }, wait)
    }
    plan()
    return () => {
      clearTimeout(timer)
      running.forEach((a) => a.stop())
      document.removeEventListener('visibilitychange', whenVisible)
    }
  }, [calm])
}
