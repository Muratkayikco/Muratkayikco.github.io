import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

export function PageTitle({ className, ...props }: ComponentProps<'h1'>) {
  return (
    <h1
      tabIndex={-1}
      className={cn(
        'mb-6 font-display text-[clamp(2.2rem,5.5vw,4rem)]/[1.05] font-[750] tracking-[-.03em] text-balance',
        className,
      )}
      {...props}
    />
  )
}
