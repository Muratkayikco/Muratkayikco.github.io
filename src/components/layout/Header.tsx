import { useLang, useT } from '@/i18n'
import { asset } from '@/lib/utils'
import { useUi } from '@/store/ui'
import { Button, ButtonLink } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'

/** Ad ve özgeçmiş tuşu sadece "Yaptığım İşler" sayfalarında görünür */
export function Header({ showIdentity }: { showIdentity: boolean }) {
  const t = useT()
  const lang = useLang()
  const { menuOpen, setMenuOpen } = useUi()
  return (
    <header className="flex items-center justify-end px-[clamp(20px,4vw,48px)] py-5 [grid-area:head] max-nav:sticky max-nav:top-0 max-nav:z-4 max-nav:justify-between max-nav:bg-black">
      <Button
        id="menu"
        variant="outline"
        aria-expanded={menuOpen}
        aria-controls="panel"
        onClick={() => setMenuOpen(!menuOpen)}
        className="px-4 py-[13px] text-base/none hover:border-edge hover:bg-transparent hover:text-text nav:hidden"
      >
        {t('nav.menu')}
      </Button>
      {showIdentity && (
        <>
          <div className="mr-auto leading-[1.35] max-xl:mr-6 max-xl:flex-1 max-nav:hidden">
            <b className="block font-display text-[1.1rem]/[1.3] font-[650] max-lg:whitespace-nowrap">{t('name')}</b>
            <span className="text-[.98rem] text-soft max-lg:hidden">{t('role')}</span>
          </div>
          <ButtonLink
            variant="outline"
            href={asset(t('cv.file'))}
            hrefLang={lang}
            download
            aria-label={t('cv.label')}
            className="mr-6 max-nav:mr-3 max-nav:ml-auto max-nav:px-3.5"
          >
            <Icon name="download" className="size-[18px] flex-none" />
            <span className="max-nav:hidden">{t('cv.label')}</span>
            <span className="nav:hidden">CV</span>
          </ButtonLink>
        </>
      )}
      {/* LOGO: public klasörüne logo.png adıyla yükle, burada kendiliğinden görünür */}
      <div className="flex h-16 w-[180px] items-center justify-end max-lg:w-[130px] max-nav:h-[52px] max-nav:w-[110px]">
        {__HAS_LOGO__ && <img src={asset('/logo.png')} alt={t('name')} className="max-h-full max-w-full mix-blend-screen" />}
      </div>
    </header>
  )
}
