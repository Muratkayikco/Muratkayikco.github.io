import { useT } from '@/i18n'
import { asset, external } from '@/lib/utils'
import { ButtonLink } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { PageTitle } from '@/components/ui/PageTitle'

export function Certificates() {
  const t = useT()
  return (
    <section>
      <PageTitle className="text-[clamp(2.1rem,4vw,3.4rem)]/[1.05]">{t('nav.certificates')}</PageTitle>
      <ul className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(min(100%,330px),1fr))] gap-x-12">
        {t('certificates.items').map((item) => (
          <li key={item.title} className="border-t border-edge pt-6 pb-9">
            <h2 className="mb-3 font-display text-[1.45rem]/[1.28] font-[650] tracking-[-.01em] text-pretty">{item.title}</h2>
            {item.role && <p className="mb-2 font-semibold">{item.role}</p>}
            {item.text && <p className="mb-2 text-body">{item.text}</p>}
            {(item.file ?? item.link) && (
              <ButtonLink
                href={asset((item.file ?? item.link)!)}
                aria-label={`${item.linkLabel ?? t('certificates.view')}: ${item.title}`}
                className="mt-2.5"
                {...external}
              >
                {item.linkLabel ?? t('certificates.view')}
              </ButtonLink>
            )}
          </li>
        ))}
      </ul>
      <Card tone="light" className="mt-6 rounded-[36px] px-[clamp(24px,3.4vw,52px)] py-[clamp(36px,4vw,56px)]">
        <h2 className="mb-10 text-center font-display text-[clamp(1.9rem,3.6vw,2.8rem)]/[1.1] font-[750] tracking-[-.02em]">
          {t('certificates.licencesTitle')}
        </h2>
        <ul className="grid grid-cols-[repeat(4,auto)] justify-between gap-7 max-xl:grid-cols-2 max-xs:grid-cols-1 max-xs:gap-6">
          {t('certificates.licences').map((item) => (
            <li key={item.title[0]}>
              <h3 className="mb-2 font-display text-[clamp(1.3rem,1.75vw,2rem)]/[1.15] font-bold tracking-[-.02em] max-xl:text-[1.6rem]/[1.15]">
                {item.title[0]}
                <br />
                {item.title[1]}
              </h3>
              {item.file && (
                <ButtonLink
                  href={asset(item.file)}
                  aria-label={`${t('certificates.view')}: ${item.title.join(' ')}`}
                  className="mt-2.5 px-5 text-base/[1.65] hover:bg-black hover:text-white"
                  {...external}
                >
                  {t('certificates.view')}
                </ButtonLink>
              )}
            </li>
          ))}
        </ul>
      </Card>
    </section>
  )
}
