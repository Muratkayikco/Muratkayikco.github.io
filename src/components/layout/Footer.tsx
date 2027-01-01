import { external, SITE } from '@/lib/utils'

const link = 'py-3 text-soft underline-offset-[.3em] hover:text-text hover:underline'

export function Footer() {
  return (
    <footer className="sticky bottom-0 z-5 flex min-h-[60px] items-center gap-x-8 gap-y-1 border-t border-line bg-black px-7 text-base/[1.65] [grid-area:foot] max-nav:gap-x-5 max-nav:px-5 max-nav:text-[.95rem]">
      <span>©2027 Murat Kayık</span>
      <a href={SITE.github} {...external} className={link}>GitHub</a>
      <a href={SITE.linkedin} {...external} className={link}>LinkedIn</a>
    </footer>
  )
}
