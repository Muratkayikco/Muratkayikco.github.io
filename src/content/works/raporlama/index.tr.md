---
title: Raporlama ve Analiz
order: 1
description: Farklı kaynaklardaki veriyi Power BI, SQL Server ve SSAS Tabular ile anlaşılır raporlara dönüştürüyorum. Etkileşimli AdventureWorks satış raporumu incele.
---

## Dağınık veriden anlaşılır rapora

Farklı kaynaklardaki veriyi bir araya getirip düzenliyor, ekiplerin karar alırken kullanabileceği raporlara dönüştürüyorum. Veriyi kaynağından almaktan Power BI panelini hazırlamaya kadar sürecin her adımında çalıştım.

MLP Care’de 40’tan fazla hastanenin verisiyle çalıştım; operasyon, finans, kalite ve misafir deneyimi dahil 15’ten fazla iş birimine rapor hazırladım. Koç Üniversitesi’nde ise elle hazırlanan raporları Power BI’a taşıdım.

**Kullandığım araçlar:** Power BI, SQL Server, SSIS, SSAS Tabular ve SSRS

### AdventureWorks Satış Performansı

SQL Server’daki veri ambarı üzerine bir tabular model kurdum, 15 DAX ölçüsüyle bu yönetici özetini hazırladım. Veriler Microsoft’un örnek verisidir.

<Tip>BU RAPOR ETKİLEŞİMLİDİR. FİLTRELERİ VE GRAFİKLERİ KULLANARAK RAPORLA İSTEDİĞİN GİBİ OYNAYABİLİRSİN.</Tip>

<PowerBI title="AdventureWorks Power BI raporu" src="https://app.powerbi.com/view?r=eyJrIjoiZTZjOWI1OGEtYmU1MS00NjgxLWE4ODctZmJkMDE5YjM2NDAyIiwidCI6IjA0OGY2Yjk5LTMzOTMtNDdjZi04MjU3LWVmMGU0YWFlZjAwNyJ9" />

<Note>Bu raporu, SSAS Tabular modele canlı bağlantıyla hazırladım. Burada Import moduyla yayınlanıyor, çünkü Power BI canlı bağlantılı raporların herkese açık paylaşılmasına izin vermiyor.</Note>

<Button href="https://app.powerbi.com/view?r=eyJrIjoiZTZjOWI1OGEtYmU1MS00NjgxLWE4ODctZmJkMDE5YjM2NDAyIiwidCI6IjA0OGY2Yjk5LTMzOTMtNDdjZi04MjU3LWVmMGU0YWFlZjAwNyJ9">Raporu tam ekran aç</Button>

### Rapor hakkında analiz ve çıkarımlar

- Satışlar 2012’de %17 düşmüş, 2013’te ise neredeyse üç katına çıkmış.
- 2013 gelirinin %94’ü bisikletlerden geliyor. Tek kategoriye bu kadar bağlı olmak bir risk.
- Aksesuarlar gelirin yalnızca %4’ü, ama kâr marjı %63 ile genel ortalamanın (%41) çok üstünde. 2013’teki her 10 müşteriden 8’i aksesuar almış.
- 2013 satışlarının %60’ı iki ülkeden geliyor: ABD ve Avustralya.
- 2013’te en zayıf ay şubat, en güçlü ay aralık. Aralık satışı ocağın iki katından fazla.

### Örnekler

![Tabular model diyagramı](/raporlama-model.png "Tabular modelin diyagramı: satış tablosu ve ona bağlı boyut tabloları")
![Visual Studio DAX ölçüleri](/raporlama-olculer.png "Visual Studio’da satış tablosu ve altında DAX ölçüleri")
