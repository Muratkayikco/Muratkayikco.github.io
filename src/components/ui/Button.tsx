import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

const base = 'inline-flex items-center rounded-full font-semibold no-underline transition-colors duration-200 motion-reduce:transition-none'

const variants = {
  /** Renkli ana tuş */
  solid: 'fill-1 whitespace-nowrap px-[26px] py-3 text-black hover:bg-white hover:bg-none',
  /** Koyu, renkli çerçeveli tuş */
  pill: 'min-h-[52px] gap-3 border border-[color-mix(in_srgb,var(--mark)_55%,#000)] bg-[color-mix(in_srgb,var(--mark)_12%,#000)] py-2.5 pl-[18px] pr-6 text-[1.02rem]/none text-text hover:border-mark hover:bg-[color-mix(in_srgb,var(--mark)_21%,#000)] [&_svg]:size-[22px] [&_svg]:flex-none [&_svg]:text-mark',
  /** İnce çerçeveli sade tuş */
  outline: 'gap-2.5 whitespace-nowrap border border-edge px-[18px] py-3 hover:border-text hover:bg-text hover:text-black',
  /** Yuvarlak ok tuşu */
  round: 'size-[46px] flex-none justify-center border border-edge text-text hover:bg-text hover:text-black [&_svg]:size-5',
}
export type ButtonVariant = keyof typeof variants

export const buttonClass = (variant: ButtonVariant = 'solid', className?: string) => cn(base, variants[variant], className)

export function Button({ variant = 'solid', className, type = 'button', ...props }: ComponentProps<'button'> & { variant?: ButtonVariant }) {
  return <button type={type} className={buttonClass(variant, className)} {...props} />
}

export function ButtonLink({ variant = 'solid', className, ...props }: ComponentProps<'a'> & { variant?: ButtonVariant }) {
  return <a className={buttonClass(variant, className)} {...props} />
}
