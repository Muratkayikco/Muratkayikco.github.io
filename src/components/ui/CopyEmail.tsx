import { useEffect, useRef, useState } from 'react'
import { useT } from '@/i18n'
import { cn, SITE } from '@/lib/utils'
import { Button } from './Button'

function legacyCopy(text: string) {
  const area = document.createElement('textarea')
  area.value = text
  area.style.cssText = 'position:fixed;opacity:0'
  document.body.append(area)
  area.select()
  let ok = false
  try {
    ok = document.execCommand('copy')
  } catch {}
  area.remove()
  return ok
}

export function CopyEmail() {
  const t = useT()
  const [done, setDone] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!done) return
    const timer = setTimeout(() => setDone(false), 2200)
    return () => clearTimeout(timer)
  }, [done])

  const copy = async () => {
    let ok = false
    try {
      await navigator.clipboard.writeText(SITE.email)
      ok = true
    } catch {
      ok = legacyCopy(SITE.email)
      button.current?.focus()
    }
    if (ok) setDone(true)
    else prompt(t('contact.copyFallback'), SITE.email)
  }

  return (
    <>
      <Button ref={button} variant="pill" onClick={copy}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {done ? (
            <path d="M4 12.5l5 5L20 6.5" />
          ) : (
            <>
              <rect x="8" y="8" width="13" height="13" rx="3" />
              <path d="M16 8V6a3 3 0 0 0-3-3H6a3 3 0 0 0-3 3v7a3 3 0 0 0 3 3h2" />
            </>
          )}
        </svg>
        <span className={cn(done && 'hidden')}>{t('contact.copy')}</span>
        <span className={cn(!done && 'hidden')}>{t('contact.copied')}</span>
      </Button>
      <span role="status" className="sr-only">{done && t('contact.copiedStatus')}</span>
    </>
  )
}
