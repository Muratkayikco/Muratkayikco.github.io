import { LANGS, translate } from '@/i18n'
import { legacyMap, pathOf, translated, type Route } from './routes'
import { SITE } from './utils'

export function titleOf(route: Route) {
  const name = translate(route.lang, 'name')
  if (route.page === 'notFound') return `404 | ${name}`
  if (route.page === 'home') return name
  const title = route.project?.title ?? route.area?.title ?? translate(route.lang, `nav.${route.page}`)
  return `${title} | ${name}`
}

export function descriptionOf(route: Route) {
  if (route.page === 'notFound') return ''
  return (route.project ?? route.area)?.description || translate(route.lang, `seo.${route.page}`)
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Derleme sırasında her sayfanın <head> bölümüne yazılan etiketler */
export function headOf(route: Route, path: string) {
  const { lang } = route
  const title = titleOf(route)
  if (route.page === 'notFound') return `<title>${esc(title)}</title>\n<meta name="robots" content="noindex">`
  const url = SITE.url + path
  const isHome = route.page === 'home'
  const cover = route.project?.cover ?? route.area?.cover
  const image = cover ? new URL(cover, SITE.url).href : `${SITE.url}/onizleme.png`
  const alternates = LANGS.map((l) => [l, translated(route, l)] as const).filter((x) => x[1])
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(descriptionOf(route))}">`,
    `<link rel="canonical" href="${url}">`,
    ...(alternates.length > 1
      ? [
          ...alternates.map(([l, p]) => `<link rel="alternate" hreflang="${l}" href="${SITE.url}${p}">`),
          `<link rel="alternate" hreflang="x-default" href="${SITE.url}${alternates[0][1]}">`,
        ]
      : []),
    `<meta property="og:type" content="${route.project ? 'article' : 'website'}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:locale" content="${lang === 'tr' ? 'tr_TR' : 'en_US'}">`,
    `<meta property="og:site_name" content="${translate(lang, 'name')}">`,
    `<meta property="og:title" content="${esc(isHome ? translate(lang, 'seo.shareTitle') : title)}">`,
    `<meta property="og:description" content="${esc(isHome ? translate(lang, 'seo.shareText') : descriptionOf(route))}">`,
    `<meta property="og:image" content="${image}">`,
    ...(cover ? [] : ['<meta property="og:image:width" content="1200">', '<meta property="og:image:height" content="630">']),
    '<meta name="twitter:card" content="summary_large_image">',
  ]
  if (isHome) {
    const person = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: translate(lang, 'name'),
      jobTitle: translate(lang, 'role'),
      url: SITE.url,
      sameAs: [SITE.linkedin, SITE.github],
    }
    tags.push(`<script type="application/ld+json">${JSON.stringify(person)}</script>`)
  }
  if (path === '/') tags.push(`<script>${entryScript()}</script>`)
  return tags.join('\n')
}

/**
 * Sadece muratkayik.com/ adresinde çalışır:
 *  - eski "#isler/raporlama" ve "?lang=en" linklerini yeni adrese taşır
 *  - ilk kez gelen ve tarayıcısı Türkçe olmayan ziyaretçiyi İngilizce sayfaya götürür (arama motorları hariç)
 */
function entryScript() {
  const maps = JSON.stringify({ tr: legacyMap('tr'), en: legacyMap('en') })
  return `(function(){var m=${maps},q=new URLSearchParams(location.search),l=q.get('lang'),s=null,bot=/bot|crawl|spider|slurp|preview|facebookexternalhit|linkedin|lighthouse/i.test(navigator.userAgent);try{s=localStorage.getItem('lang')}catch(e){}function ok(v){return v==='tr'||v==='en'}var d=ok(l)?l:bot?'tr':ok(s)?s:(navigator.language||'tr').toLowerCase().indexOf('tr')===0?'tr':'en',h=location.hash.slice(1),p=m[d][h]||${JSON.stringify({ tr: '/', en: pathOf('en', 'home') })}[d];if(ok(l)){try{localStorage.setItem('lang',l)}catch(e){}}q.delete('lang');var t=q.toString();t=p+(t?'?'+t:'');if(p!=='/'){document.documentElement.style.visibility='hidden';try{if(document.referrer)sessionStorage.setItem('kaynak',document.referrer)}catch(e){}location.replace(t)}else if(l||m[d][h])history.replaceState(null,'',t)})()`
}
