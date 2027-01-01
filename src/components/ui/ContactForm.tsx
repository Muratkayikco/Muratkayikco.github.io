import { useEffect, useRef, useState, type ComponentProps, type FormEvent } from 'react'
import { useT } from '@/i18n'
import { cn, SITE } from '@/lib/utils'
import { Button } from './Button'

const field =
  'mb-[22px] w-full rounded-[14px] border border-edge bg-[#111110] px-4 py-3 text-text focus:border-mark focus:outline-2 focus:outline-offset-0 focus:outline-mark'

function Field({ label, id, ...props }: ComponentProps<'input'> & { label: string }) {
  return (
    <>
      <label htmlFor={id} className="mb-2 font-semibold">{label}</label>
      <input id={id} required className={field} {...props} />
    </>
  )
}

const ACTION = 'https://api.web3forms.com/submit'

export function ContactForm() {
  const t = useT()
  const [state, setState] = useState<'idle' | 'busy' | 'ok' | 'error'>('idle')
  const [mailto, setMailto] = useState(`mailto:${SITE.email}`)
  const result = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (state !== 'idle') result.current?.scrollIntoView({ block: 'nearest' })
  }, [state])

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (state === 'busy') return
    const form = e.currentTarget
    const get = (name: string) => form.elements.namedItem(name) as HTMLInputElement
    const name = get('name').value.trim()
    const email = get('email').value.trim()
    const message = get('message').value.trim()
    for (const [key, value] of [['name', name], ['message', message]])
      if (!value) {
        get(key).value = ''
        form.reportValidity()
        return
      }
    const subject = `muratkayik.com: ${name}`
    setMailto(`mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`)
    setState('busy')
    try {
      const res = await fetch(ACTION, {
        method: 'POST',
        signal: AbortSignal.timeout(20000),
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: SITE.formKey, name, email, message, replyto: email, subject,
          from_name: 'muratkayik.com', botcheck: get('botcheck').value,
        }),
      })
      const data = await res.json()
      if (!res.ok || String(data.success) !== 'true') throw new Error(data.message || res.status)
      form.reset()
      setState('ok')
    } catch (err) {
      console.warn('Form:', (err as Error).message)
      setState('error')
    }
  }

  return (
    <>
      <form onSubmit={submit} action={ACTION} method="post" className="grid max-w-[34rem]">
        <input type="hidden" name="access_key" value={SITE.formKey} />
        <Field label={t('contact.name')} id="f-ad" name="name" type="text" autoComplete="name" maxLength={100} />
        <Field label={t('contact.email')} id="f-mail" name="email" type="email" autoComplete="email" maxLength={150} />
        <label htmlFor="f-mesaj" className="mb-2 font-semibold">{t('contact.message')}</label>
        <textarea id="f-mesaj" name="message" rows={6} maxLength={5000} required className={cn(field, 'min-h-[9em]')} />
        {/* Botlar için tuzak alan, ziyaretçi görmez */}
        <input type="text" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] size-px" />
        <Button type="submit" disabled={state === 'busy'} className="justify-self-start px-[26px] py-4 text-[1.05rem]/none disabled:opacity-55">
          {t('contact.send')}
        </Button>
        <p className="mt-4 text-[.95rem] text-soft">{t('contact.note')}</p>
      </form>
      <div ref={result} role="status" className="scroll-mb-[90px]">
        {state !== 'idle' && (
          <p className="mt-5 max-w-[34rem] rounded-[20px] bg-panel px-5 py-4 text-body">
            {t(`contact.${state}`)}
            {state === 'error' && (
              <> <a href={mailto} className="underline">{t('contact.errorLink')}</a>.</>
            )}
          </p>
        )}
      </div>
    </>
  )
}
