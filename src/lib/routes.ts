import type { Lang } from '@/i18n'
import { AREAS, type Area, type Project } from './works'

export type Page = 'home' | 'about' | 'works' | 'certificates' | 'contact'
export type Route =
  | { page: Page; lang: Lang; area?: Area; project?: Project }
  | { page: 'notFound'; lang: Lang; area?: undefined; project?: undefined }

const PATHS: Record<Lang, Record<Page, string>> = {
  tr: { home: '/', about: '/hakkimda/', works: '/isler/', certificates: '/sertifikalar/', contact: '/iletisim/' },
  en: { home: '/en/', about: '/en/about/', works: '/en/work/', certificates: '/en/certificates/', contact: '/en/contact/' },
}

export const pathOf = (lang: Lang, page: Page) => PATHS[lang][page]
export const areaPath = (area: Area) => `${PATHS[area.lang].works}${area.slug}/`
export const projectPath = (area: Area, project: Project) => `${areaPath(area)}${project.slug}/`

/** Adresin hangi sayfa olduğunu bulur */
export function resolve(pathname: string): Route {
  const path = `/${decodeURI(pathname).replace(/index\.html$/, '').split('/').filter(Boolean).join('/')}/`.replace('//', '/')
  const lang: Lang = path.startsWith('/en/') ? 'en' : 'tr'
  for (const [page, p] of Object.entries(PATHS[lang])) if (p === path) return { page: page as Page, lang }
  for (const area of AREAS[lang]) {
    if (areaPath(area) === path) return { page: 'works', lang, area }
    for (const project of area.projects)
      if (projectPath(area, project) === path) return { page: 'works', lang, area, project }
  }
  return { page: 'notFound', lang }
}

/** Aynı sayfanın öteki dildeki adresi. Çevirisi yoksa null. */
export function translated(route: Route, lang: Lang): string | null {
  if (route.page === 'notFound') return null
  if (!route.area) return pathOf(lang, route.page)
  const area = AREAS[lang].find((a) => a.id === route.area!.id)
  if (!area) return null
  if (!route.project) return areaPath(area)
  const project = area.projects.find((p) => p.id === route.project!.id)
  return project ? projectPath(area, project) : null
}

/** Dil tuşu için: çevirisi yoksa bir üst sayfaya gider */
export function switchPath(route: Route, lang: Lang): string {
  return (
    translated(route, lang) ??
    (route.area && translated({ ...route, project: undefined } as Route, lang)) ??
    pathOf(lang, route.page === 'notFound' ? 'home' : route.page)
  )
}

/** Derleme sırasında oluşturulacak bütün adresler */
export function allPaths(): string[] {
  return (['tr', 'en'] as Lang[]).flatMap((lang) => [
    ...Object.values(PATHS[lang]),
    ...AREAS[lang].flatMap((a) => [areaPath(a), ...a.projects.map((p) => projectPath(a, p))]),
  ])
}

/** Eski "#isler/raporlama" linklerinin yeni karşılıkları */
export function legacyMap(lang: Lang): Record<string, string> {
  const p = PATHS[lang]
  return {
    anasayfa: p.home,
    hakkimda: p.about,
    isler: p.works,
    sertifikalar: p.certificates,
    iletisim: p.contact,
    ...Object.fromEntries(AREAS[lang].map((a) => [`isler/${a.id}`, areaPath(a)])),
  }
}
