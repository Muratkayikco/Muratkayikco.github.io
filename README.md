# muratkayik.com

Kişisel sitem. Vite, React, TypeScript ve Tailwind CSS v4 ile yapıldı.
`main` dalına yüklenen her değişiklik birkaç dakika içinde kendiliğinden yayına girer.
Durumunu depodaki **Actions** sekmesinden görebilirsin: yeşil tik yayında, kırmızı çarpı hata demektir.
Hata olursa site bozulmaz, önceki hali yayında kalır.

## Yeni proje eklemek

1. GitHub'da `src/content/works` klasörünü, sonra projenin ait olduğu alanı aç (`raporlama`, `yapay-zeka` ya da `drone`).
2. **Add file → Create new file** de. Dosya adı: `hastane-veri-ambari.tr.md`
3. Şu şablonu yapıştırıp doldur:

```md
---
title: Hastane Veri Ambarı
description: Google'da ve proje kartında görünen bir iki cümle.
date: 2027-01-15
cover: /hastane-kapak.png
---

## Projenin kısa özeti

Yazın buraya. **Kalın yazı** böyle yazılır.

### Nasıl yaptım

- Birinci madde
- İkinci madde
```

4. **Commit changes** de.

Proje, alanının altındaki "Projeler" bölümünde çıkar ve kendi sayfası olur:
`muratkayik.com/isler/raporlama/hastane-veri-ambari/`

- **İngilizcesi:** aynı adla `.en.md` dosyası aç (`hastane-veri-ambari.en.md`). İngilizce adresin farklı olması için üst bölüme `slug: hospital-data-warehouse` ekle. Bu dosya yoksa proje İngilizce sitede görünmez.
- **Kapak resmi:** resmi `public` klasörüne yükle. `cover` satırını silersen kartta renkli zeminde projenin adı yazar.
- **Gizlemek:** üst bölüme `draft: true` ekle.

### Yazının içinde kullanabileceklerin

| Ne | Nasıl yazılır |
|---|---|
| Resim | `![Resimde ne var](/resim.png "Altındaki açıklama")` Alt alta iki resim yan yana görünür. |
| Renkli tuş | `<Button href="https://...">Tuşun yazısı</Button>` |
| Power BI raporu | `<PowerBI title="Raporun adı" src="https://app.powerbi.com/view?r=..." />` |
| Renk değiştiren uyarı | `<Tip>DİKKAT ÇEKEN YAZI</Tip>` |
| Küçük gri not | `<Note>Not</Note>` |

## Nereyi değiştirmek için hangi dosya

| Ne | Nerede |
|---|---|
| İşlerin yazıları | `src/content/works/<alan>/index.tr.md` ve `index.en.md` |
| Diğer bütün yazılar (Hakkımda, deneyim, sertifikalar...) | `src/i18n/tr.ts` ve `src/i18n/en.ts` |
| CV'ler, sertifikalar, resimler | `public` (aynı adla yüklersen eskisinin yerine geçer) |
| Logo | `public/logo.png` adıyla yükle, sağ üstte çıkar |
| Renkler ve değişme süresi | `src/lib/accent.ts` |
| Arka planlar, sıraları ve süreleri | `src/components/ui/Backdrop.tsx` |

`public/CNAME` dosyasına dokunma, site adresi ona bağlı.

## Bilgisayarda çalıştırmak (geliştirici için)

```bash
npm install
npm run dev            # geliştirme
npm run build          # dist klasörüne bütün sayfaları üretir
npm run build:preview  # onizleme/index.html: çift tıklayınca açılan tek dosya
```

| Klasör | İçinde |
|---|---|
| `src/components/ui` | Button, Card, Carousel, Markdown gibi parçalar |
| `src/components/layout` | Header, Sidebar, Footer |
| `src/content/works` | İşlerin markdown dosyaları |
| `src/i18n` | TR ve EN metinler (rosetta) |
| `src/lib` | `cn`, adresler, SEO, sayaç, renk geçişi |
| `src/pages` | Sayfalar |
| `src/store` | Zustand store |
| `scripts/prerender.mjs` | Derleme sonunda her sayfayı hazır HTML yapar |
