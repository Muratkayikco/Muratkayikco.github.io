import { renderToString } from 'react-dom/server'
import { Router } from 'wouter'
import { App } from './App'
import { LANGS } from './i18n'
import { allPaths, resolve, translated } from './lib/routes'
import { headOf } from './lib/seo'
import { SITE } from './lib/utils'

export const paths = allPaths()

export function render(path: string) {
  const route = resolve(path)
  const html = renderToString(
    <Router ssrPath={path}>
      <App />
    </Router>,
  )
  return { html, head: headOf(route, path), lang: route.lang }
}

export function sitemap() {
  const urls = paths.map((path) => {
    const route = resolve(path)
    const links = LANGS.map((l) => [l, translated(route, l)] as const)
      .filter((x) => x[1])
      .map(([l, p]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${SITE.url}${p}"/>`)
    return `<url><loc>${SITE.url}${path}</loc>${links.join('')}</url>`
  })
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`
}
