import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** Tailwind sınıflarını birleştirir, çakışanlarda sonuncusu geçerli olur */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** "Hastane Veri Ambarı" -> "hastane-veri-ambari" */
export function slugify(text: string) {
  const map: Record<string, string> = { ı: 'i', ğ: 'g', ü: 'u', ş: 's', ö: 'o', ç: 'c', â: 'a', î: 'i', û: 'u' }
  return text
    .toLocaleLowerCase('tr')
    .replace(/[ığüşöçâîû]/g, (c) => map[c])
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

/** Kalanı her zaman 0..n-1 aralığında verir */
export const mod = (value: number, n: number) => ((value % n) + n) % n

/** public klasöründeki dosyanın adresi. Tek dosyalık önizlemede canlı siteyi gösterir. */
export const asset = (path: string) =>
  import.meta.env.MODE === 'onizleme' && path.startsWith('/') ? SITE.url + path : path

export const SITE = {
  url: 'https://muratkayik.com',
  email: 'muratkayikco@gmail.com',
  github: 'https://github.com/Muratkayikco',
  linkedin: 'https://www.linkedin.com/in/muratkayik',
  formKey: 'fa22b11f-ce28-4664-86bd-e0fe334f20c5',
} as const

/** Yeni sekmede açılan bağlantılar için */
export const external = { target: '_blank', rel: 'noopener' } as const
