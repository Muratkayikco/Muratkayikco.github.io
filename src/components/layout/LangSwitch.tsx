import { useLocation } from 'wouter'
import { LANGS, type Lang } from '@/i18n'
import { switchPath, type Route } from '@/lib/routes'
import { cn } from '@/lib/utils'

const names: Record<Lang, string> = { tr: 'Türkçe', en: 'English' }

/** Gerçek bağlantılar: arama motorları öteki dili buradan da bulur */
export function LangSwitch({ route, label }: { route: Route; label: string }) {
  const [, navigate] = useLocation()
  return (
    <div role="group" aria-label={label} className="flex gap-1 pl-[22px]">
      {LANGS.map((lang) => (
        <a
          key={lang}
          href={switchPath(route, lang)}
          lang={lang}
          hrefLang={lang}
          aria-label={names[lang]}
          aria-current={route.lang === lang || undefined}
          onClick={(e) => {
            try {
              localStorage.setItem('lang', lang)
            } catch {}
            if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) return
            e.preventDefault()
            if (lang !== route.lang) navigate(switchPath(route, lang) + location.search, { replace: true })
          }}
          className={cn(
            'rounded-full px-2.5 py-3 text-[.95rem]/none font-semibold text-soft hover:text-text',
            route.lang === lang && 'text-text underline decoration-mark decoration-2 underline-offset-[.4em]',
          )}
        >
          {lang.toUpperCase()}
        </a>
      ))}
    </div>
  )
}
