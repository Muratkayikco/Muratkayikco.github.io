import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

const tones = {
  dark: 'bg-panel p-[clamp(24px,3.4vw,44px)] rounded-[32px]',
  light: 'bg-white text-black rounded-[32px] [&_:focus-visible]:outline-black',
}

/** Yuvarlak köşeli kutu */
export function Card({ tone = 'dark', className, ...props }: ComponentProps<'div'> & { tone?: keyof typeof tones }) {
  return <div className={cn(tones[tone], className)} {...props} />
}
