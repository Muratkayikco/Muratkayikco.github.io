import type { Lang } from '@/i18n'
import { slugify } from './utils'

/**
 * src/content/works klasöründeki .md dosyalarını okur.
 *   raporlama/index.tr.md            -> iş alanı (dönen alandaki kart)
 *   raporlama/hastane-projesi.tr.md  -> o alanın içindeki proje, kendi sayfası olur
 */
export type Entry = {
  id: string
  lang: Lang
  slug: string
  title: string
  description: string
  cover?: string
  date?: string
  order: number
  body: string
}
export type Project = Entry & { areaId: string }
export type Area = Entry & { projects: Project[] }

const files = import.meta.glob<string>('../content/works/**/*.md', { query: '?raw', import: 'default', eager: true })

function fail(file: string, message: string): never {
  throw new Error(`\n\n  ${file.replace('../', 'src/')}\n  ${message}\n`)
}

function parse(file: string, raw: string) {
  const match = /^\uFEFF?\s*---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)([\s\S]*)$/.exec(raw)
  if (!match) fail(file, 'Dosya "---" satırları arasında title ve description ile başlamalı. Örnek: _ornek.tr.md')
  const meta: Record<string, string> = {}
  for (const line of match[1].split(/\r?\n/)) {
    const i = line.indexOf(':')
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^(["'])(.*)\1$/, '$2')
  }
  if (!meta.title) fail(file, 'Başlık eksik. En üstteki bölüme "title: Projenin adı" satırını ekle.')
  return { meta, body: match[2].trim() }
}

const entries: (Entry & { areaId: string; isArea: boolean })[] = []
for (const [file, raw] of Object.entries(files)) {
  const parts = file.split('/works/')[1].split('/')
  const name = parts.at(-1)!
  if (name.startsWith('_') || name === 'README.md') continue
  if (parts.length !== 2) fail(file, 'Dosya bir iş alanının klasöründe olmalı, örneğin works/raporlama/')
  const match = /^(.+)\.(tr|en)\.md$/.exec(name)
  if (!match) fail(file, 'Dosya adı ".tr.md" ya da ".en.md" ile bitmeli, örneğin proje-adi.tr.md')
  const { meta, body } = parse(file, raw)
  if (meta.draft === 'true') continue
  const isArea = match[1] === 'index'
  const id = isArea ? parts[0] : slugify(match[1])
  entries.push({
    id,
    areaId: parts[0],
    isArea,
    lang: match[2] as Lang,
    slug: slugify(meta.slug || id),
    title: meta.title,
    description: meta.description ?? '',
    cover: meta.cover || undefined,
    date: meta.date || undefined,
    order: Number(meta.order) || 99,
    body,
  })
}

function build(lang: Lang): Area[] {
  const own = entries.filter((e) => e.lang === lang)
  const areas = own
    .filter((e) => e.isArea)
    .sort((a, b) => a.order - b.order)
    .map((area) => ({
      ...area,
      projects: own
        .filter((e) => !e.isArea && e.areaId === area.id)
        .sort((a, b) => a.order - b.order || (b.date ?? '').localeCompare(a.date ?? '') || a.title.localeCompare(b.title, lang)),
    }))
  const seen = new Set<string>()
  for (const area of areas)
    for (const e of [area, ...area.projects]) {
      const key = e === area ? area.slug : `${area.slug}/${e.slug}`
      if (seen.has(key)) throw new Error(`İki dosya aynı adresi kullanıyor (${lang}): ${key}`)
      seen.add(key)
    }
  return areas
}

export const AREAS: Record<Lang, Area[]> = { tr: build('tr'), en: build('en') }
