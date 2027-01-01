/**
 * Sitenin Türkçe metinleri. "Yaptığım İşler" yazıları burada değil,
 * src/content/works klasöründeki .md dosyalarındadır.
 * Buraya eklediğin her satırın İngilizcesini en.ts dosyasına da ekle.
 */
export const tr = {
  name: 'Murat Kayık',
  role: 'Veri Analisti – Planlama ve Raporlama Uzmanı',
  cv: { label: 'Özgeçmişi indir', file: '/Murat_Kayik_CV_TR.pdf' },

  nav: {
    label: 'Sayfalar',
    menu: 'Menü',
    language: 'Dil',
    home: 'Ana Sayfa',
    about: 'Hakkımda',
    works: 'Yaptığım İşler',
    certificates: 'Sertifikalar, Eğitimler ve Projeler',
    contact: 'İletişim',
  },

  /** Google'da ve paylaşım önizlemesinde görünen açıklamalar */
  seo: {
    shareTitle: 'Murat Kayık | Veri Analisti, Planlama ve Raporlama Uzmanı',
    shareText: 'Etkileşimli Power BI raporum, yaptığım işler ve özgeçmişim.',
    home: 'Murat Kayık, İstanbul. Veri Analisti, Planlama ve Raporlama Uzmanı. Power BI, SQL Server ve SSAS Tabular ile hazırladığım çalışmalar.',
    about: 'Murat Kayık kimdir: veri analizi ve raporlama deneyimim, çalıştığım yerler ve mesleki becerilerim.',
    works: 'Yaptığım işler: Power BI ile raporlama ve analiz, yapay zekâ ile içerik üretimi, drone ve çekim işleri.',
    certificates: 'Power BI, Python, veri görselleştirme ve İngilizce sertifikalarım, projelerim ve ehliyetlerim.',
    contact: 'Bana mail gönder ya da LinkedIn’den ulaş. Murat Kayık iletişim sayfası.',
  },

  home: {
    intro:
      'Dağınık veriyi, ekiplerin karar alırken kullanabildiği raporlara dönüştürüyorum. Veri analisti ve BI rollerine açığım.',
    report: 'Raporumu incele',
    next: 'Seni burada neler bekliyor',
    works: 'Raporlama, yapay zekâ ile içerik üretimi, drone ve çekim',
    about: 'Kimim ve ne yapıyorum',
    certificates: 'Aldığım eğitimler, belgelerim ve projelerim',
    contact: 'Bana nasıl ulaşırsın',
  },

  about: {
    paragraphs: [
      '1999’da İstanbul’da doğdum. İstinye Üniversitesi Yönetim Bilişim Sistemleri bölümünden mezun oldum. Hâlâ İstanbul’da yaşıyorum, burada ve yakın çevrede iş yapıyorum. Uzaktan, hibrit ve taşınma gerektiren (relocation) işlere de açığım.',
      'Yaklaşık 5 yıldır veri analizi ve raporlamayla uğraşıyorum. Bir yandan da yapay zekâ ile içerik üretiyor, drone çekimleri yapıyorum. Bu alanlarda eğitim alarak ilerlemeye devam ediyorum.',
    ],
    experience: 'Deneyim',
    /** Yeni iş eklemek için bir { ... } bloğunu en üste kopyala */
    jobs: [
      {
        when: 'Eylül 2026’dan beri',
        title: 'Gönüllü Veri Analisti',
        where: 'Krinex AI, uzaktan',
        text: 'Dağınık sağlık verilerini düzenleyen platformun veri ve veritabanı tarafından sorumluyum.',
      },
      {
        when: 'Mart 2026 – Eylül 2026',
        title: 'Planlama ve Raporlama Uzmanı',
        where: 'Koç Üniversitesi, Kariyer Gelişim Merkezi',
        text: 'Elle hazırlanan raporları Power BI’a taşıdım, veri sözlükleri ve kullanım dokümanları hazırladım.',
      },
      {
        when: 'Temmuz 2023 – Ağustos 2025',
        title: 'Veri Analisti ve Raporlama Uzmanı',
        where: 'MLP Care, AR-GE',
        text: '15’ten fazla iş birimine rapor hazırladım, 40’tan fazla hastanenin veri ambarı ve ETL süreçlerini yönetip izledim.',
      },
      {
        when: 'Ağustos 2021 – Temmuz 2023',
        title: 'Veri Analisti Uzman Yardımcısı',
        where: 'MLP Care, AR-GE',
        text: 'SSAS Tabular model geliştirmede ve SSIS süreçlerinde aktif rol aldım.',
      },
      {
        when: 'Kasım 2019 – Mart 2020',
        title: 'Stajyer',
        where: 'Massachusetts Institute of Technology, uzaktan',
        text: 'Görüntü bazlı veri etiketleme çalışmalarında yer aldım.',
      },
    ],
    skillsTitle: 'Mesleki Beceriler',
    skills: [
      { name: 'Diller', text: 'İngilizce (İleri Seviye), Almanca (Başlangıç)' },
      {
        name: 'İş Zekâsı ve Görselleştirme',
        text: 'MS Power BI, DAX, SSRS, Report Builder, Qlik Sense, Tableau, Qualtrics, MS Office programları ve Access',
      },
      {
        name: 'Veri ve Modelleme',
        text: 'MS SQL Server, SSMS, T-SQL, SSAS (Tabular Model), SSIS, Veri Ambarı (Data Warehouse), Visual Studio',
      },
    ],
  },

  works: {
    hint: 'Tekerleği çevir ya da kaydır. Açıklama için resme bas.',
    previous: 'Önceki',
    next: 'Sonraki',
    projects: 'Projeler',
  },

  certificates: {
    view: 'Sertifikayı görüntüle',
    /** file: public klasöründeki dosya, link: dış sayfa. İkisi de isteğe bağlı. */
    items: [
      {
        title: 'Moral Machine Turkish Adaptation (2021)',
        role: 'Ortak oluşturucu, İstanbul',
        text: 'MIT projesi olan Moral Machine’in Türkiye uyarlaması ve New York Teknoloji Enstitüsü tarafından düzenlenen SpeedTech Konferansı’nda mezuniyet projesinin sunumu.',
        link: 'https://www.istinye.edu.tr/en/iisbf/bolumler/yonetim-bilisim-sistemleri/news/our-mis-students-made-presentations-speedtech',
        linkLabel: 'İçeriği görüntüle',
      },
      {
        title: 'Uygulamalı Microsoft Power BI, Bilgi Teknolojileri ve İletişim Kurumu - BTK - ICT (Temmuz 2026)',
        file: '/sertifika-power-bi.pdf',
      },
      {
        title: 'Python ile Veri Analizi (2025), Katılımcı, İstanbul',
        text: 'Doç. Dr. Yalçın Özkan - İstinye Üniversitesi',
      },
      {
        title: 'Advanced Storytelling with Data Visualizations (2023), Katılımcı, İstanbul',
        text: 'Veri görselleştirme eğitim katılım sertifikası (OraTT)',
      },
      {
        title: 'Sıfırdan İleri Seviye Python Programlama, Bilgi Teknolojileri ve İletişim Kurumu - BTK - ICT (Haziran 2023)',
        file: '/sertifika-python.pdf',
      },
      {
        title: 'British Side, Upper Intermediate Certificate (Temmuz 2026)',
        file: '/sertifika-british-side.pdf',
      },
    ] as Certificate[],
    licencesTitle: 'EHLİYETLER',
    licences: [
      { title: ['B Sınıfı', 'Sürücü Ehliyeti'] },
      { title: ['A Sınıfı', 'Sürücü Ehliyeti'] },
      { title: ['D1 Sınıfı', 'Sürücü Ehliyeti'] },
      { title: ['İHA P1', 'Ticari Drone Ehliyeti'], file: '/sertifika-iha.pdf' },
    ] as Licence[],
  },

  contact: {
    title: ['Bana mail gönder.', 'Tanışalım!'],
    copy: 'E‑postamı kopyala',
    copied: 'Kopyalandı',
    copiedStatus: 'E-posta kopyalandı',
    copyFallback: 'E-posta adresim:',
    name: 'Ad Soyad',
    email: 'Mail adresi',
    message: 'Mesaj',
    send: 'Gönder',
    note: 'Mesajın Web3Forms servisi üzerinden e‑posta kutuma ulaşır.',
    busy: 'Gönderiliyor…',
    ok: 'Mesajın iletildi. Harika! Seninle tanışmak için sabırsızlanıyorum! 🙂',
    error: 'Mesaj gönderilemedi, yazdıkların duruyor. Tekrar dene ya da',
    errorLink: 'kendi mail uygulamanla gönder',
  },
}

export type Certificate = {
  title: string
  role?: string
  text?: string
  file?: string
  link?: string
  linkLabel?: string
}
export type Licence = { title: string[]; file?: string }
export type Dictionary = typeof tr
