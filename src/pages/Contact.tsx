import { useT } from '@/i18n'
import { external, SITE } from '@/lib/utils'
import { ButtonLink } from '@/components/ui/Button'
import { ContactForm } from '@/components/ui/ContactForm'
import { CopyEmail } from '@/components/ui/CopyEmail'
import { PageTitle } from '@/components/ui/PageTitle'

export function Contact() {
  const t = useT()
  const [first, second] = t('contact.title')
  return (
    <section className="max-w-[44rem]">
      <PageTitle className="text-[clamp(2rem,4vw,3rem)]/[1.05]">
        {first} <span className="block">{second}</span>
      </PageTitle>
      <div className="mb-9 flex flex-wrap gap-3">
        <ButtonLink variant="pill" href={`${SITE.linkedin}/`} {...external}>
          <b aria-hidden="true" className="fill-1 grid size-[30px] place-items-center rounded-[9px] font-display text-[1.1rem]/none font-[750] text-black">in</b>
          LinkedIn
        </ButtonLink>
        <CopyEmail />
      </div>
      <ContactForm />
    </section>
  )
}
