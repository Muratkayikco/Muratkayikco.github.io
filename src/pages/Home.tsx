import { Link } from 'wouter'
import { useLang, useT } from '@/i18n'
import { areaPath, pathOf } from '@/lib/routes'
import { asset } from '@/lib/utils'
import { AREAS } from '@/lib/works'
import { buttonClass, ButtonLink } from '@/components/ui/Button'
import { PageTitle } from '@/components/ui/PageTitle'

const ROWS = ['works', 'about', 'certificates', 'contact'] as const

export function Home() {
  const t = useT()
  const lang = useLang()
  const report = AREAS[lang].find((a) => a.id === 'raporlama')
  return (
    <section className="max-w-[44rem]">
      <PageTitle className="mb-[22px] text-[clamp(3rem,8vw,6rem)]/[.95] tracking-[-.04em]">{t('name')}</PageTitle>
      <p className="mb-3 font-display text-[clamp(1.25rem,2.2vw,1.65rem)]/[1.3] font-[650]">{t('role')}</p>
      <p className="mb-[1em] max-w-[38rem] text-[1.15rem] text-body">{t('home.intro')}</p>
      <div className="mt-7 flex flex-wrap items-center gap-3">
        <Link href={report ? areaPath(report) : pathOf(lang, 'works')} className={buttonClass('solid', 'min-h-[52px]')}>
          {t('home.report')}
        </Link>
        <ButtonLink variant="pill" href={asset(t('cv.file'))} download className="px-6">{t('cv.label')}</ButtonLink>
      </div>
      <h2 className="mt-16 font-display text-[clamp(1.5rem,2.8vw,2.1rem)]/[1.15] font-bold tracking-[-.02em]">{t('home.next')}</h2>
      <ul className="mt-[22px]">
        {ROWS.map((page) => (
          <li key={page}>
            <Link
              href={pathOf(lang, page)}
              className="group grid grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-x-8 gap-y-1 border-t border-line py-5 [li:last-child>&]:border-b max-nav:grid-cols-1"
            >
              <b className="font-display text-[1.3rem]/[1.3] font-[650] group-hover:text-mark">{t(`nav.${page}`)}</b>
              <span className="text-soft">{t(`home.${page}`)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
