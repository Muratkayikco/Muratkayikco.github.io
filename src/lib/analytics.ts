/**
 * Ziyaretçi sayacı (GoatCounter, çerezsiz).
 * Kendi ziyaretini saydırmamak için siteyi ?sayma=0 ile aç, geri almak için ?sayma=1
 */
type Count = { path: string; title: string; event?: boolean; referrer?: string }
declare global {
  interface Window {
    goatcounter?: { no_onload?: boolean; count?: (v: Count) => void }
  }
}

const ACCOUNT = 'https://muratkayik.goatcounter.com/count'
let off = true
let last = ''
let timer = 0

function send(data: Count) {
  if (off) return
  let referrer: string | undefined
  try {
    referrer = sessionStorage.getItem('kaynak') ?? undefined
    sessionStorage.removeItem('kaynak')
  } catch {}
  window.goatcounter?.count?.(referrer ? { ...data, referrer } : data)
}

export function startAnalytics() {
  if (!import.meta.env.PROD || import.meta.env.MODE === 'onizleme') return
  off = false
  try {
    const choice = new URLSearchParams(location.search).get('sayma')
    if (choice === '0') localStorage.setItem('sayma', '0')
    if (choice === '1') localStorage.removeItem('sayma')
    off = localStorage.getItem('sayma') === '0'
  } catch {}
  if (off) return
  window.goatcounter = { no_onload: true }
  const script = document.createElement('script')
  script.async = true
  script.src = 'https://gc.zgo.at/count.js'
  script.dataset.goatcounter = ACCOUNT
  script.onload = () => countPage()
  document.head.append(script)

  document.addEventListener('click', (e) => {
    const link = (e.target as Element).closest?.('a[href]')
    if (!link) return
    const href = link.getAttribute('href')!
    const cv = /CV_(TR|EN)\.pdf$/.exec(href)
    const name = cv ? `cv-indirme-${cv[1].toLowerCase()}` : /app\.powerbi\.com/.test(href) ? 'rapor-tam-ekran' : ''
    if (name) send({ path: name, title: name, event: true })
  })
}

/** Bir saniye bekler, hızlı hızlı geçilen kartları saymaz */
export function countPage() {
  clearTimeout(timer)
  timer = window.setTimeout(() => {
    const path = location.pathname.replace(/\/$/, '') || '/'
    if (off || path === last || !window.goatcounter?.count) return
    last = path
    send({ path, title: document.title })
  }, 1000)
}
