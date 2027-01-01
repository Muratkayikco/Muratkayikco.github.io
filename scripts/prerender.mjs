/**
 * Derlemenin son adımı: her sayfayı (ve her markdown dosyasını) hazır HTML olarak dist klasörüne yazar.
 * Google ve paylaşım önizlemeleri sayfanın içeriğini böylece doğrudan görür.
 */
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'

const { render, paths, sitemap } = await import(pathToFileURL(join(process.cwd(), '.ssr/entry-server.js')))
const template = readFileSync('dist/index.html', 'utf8')
let missing = 0

function write(path, file) {
  const { html, head, lang } = render(path)
  const page = template
    .replace('<html lang="tr">', `<html lang="${lang}">`)
    .replace('<!--head-->', () => head)
    .replace('<!--app-->', () => html)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, page)
  for (const [, src] of html.matchAll(/(?:src|href)="(\/[^"#?]+\.[a-z0-9]{2,4})"/gi))
    if (!existsSync(join('dist', decodeURI(src)))) {
      missing++
      console.log(`::warning::${path} sayfası "${src}" dosyasını kullanıyor ama public klasöründe yok.`)
    }
}

for (const path of paths) write(path, join('dist', path, 'index.html'))
write('/404/', 'dist/404.html')
writeFileSync('dist/sitemap.xml', sitemap())
writeFileSync('dist/robots.txt', 'User-agent: *\nAllow: /\n\nSitemap: https://muratkayik.com/sitemap.xml\n')
rmSync('.ssr', { recursive: true, force: true })
console.log(`\n${paths.length} sayfa oluşturuldu:\n${paths.map((p) => '  ' + p).join('\n')}${missing ? `\n${missing} eksik dosya var, yukarıdaki uyarılara bak.` : ''}`)
