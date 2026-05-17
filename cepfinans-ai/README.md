# CepFinans AI

CepFinans AI, kullanıcıların gelir, gider, borç ve birikim hedeflerini analiz eden yapay zeka destekli kişisel finans asistanıdır.

Uygulama, kullanıcının finansal verilerini önce kural tabanlı hesaplama motorundan geçirir; ardından finansal sağlık skoru, borç oranı, birikim hedefi durumu, riskli harcama kategorileri ve aylık finansal özet gibi sonuçları üretir. Gemini API entegrasyonu sayesinde kullanıcıya kişiselleştirilmiş finansal öneriler ve aylık raporlar sunar.

> Not: CepFinans AI yatırım, hisse, kripto veya kesin getiri tavsiyesi vermez. Uygulama yalnızca eğitim ve kişisel bütçe farkındalığı amacıyla finansal içgörüler üretir.

---

## Proje Amacı

Birçok kullanıcı ay sonunda parasının nereye gittiğini anlamakta, borç yükünü değerlendirmekte ve birikim hedeflerinin gerçekçi olup olmadığını görmekte zorlanır.

CepFinans AI bu problemi çözmek için:

- Gelir ve giderleri analiz eder.
- Finansal sağlık skoru hesaplar.
- Harcama kategorilerini grafiklerle gösterir.
- Riskli harcama alanlarını tespit eder.
- Borç ödeme oranını ve borç risk seviyesini analiz eder.
- Birikim hedefinin ulaşılabilir olup olmadığını hesaplar.
- Gemini destekli AI ajanları ile kişiselleştirilmiş öneriler üretir.
- Aylık finansal rapor oluşturur.

---

## Özellikler

### Finansal Dashboard

- Toplam gelir
- Toplam gider
- Kalan para
- Birikim oranı
- Borç ödeme oranı
- Temel gider oranı
- Toplam borç
- Finansal sağlık skoru

### Finansal Sağlık Skoru

Uygulama, kullanıcının finansal durumunu 0-100 arasında puanlar.

Skor hesaplanırken şu metrikler dikkate alınır:

- Birikim oranı
- Borç ödeme oranı
- Temel gider oranı
- Aylık kalan para durumu

Skor aralıkları:

| Skor | Durum |
|---:|---|
| 80-100 | Healthy |
| 60-79 | Stable |
| 40-59 | Risky |
| 0-39 | Critical |

### Harcama Analizi

- Kategori bazlı harcama grafiği
- En yüksek harcama kategorisi
- Riskli isteğe bağlı harcama alanları
- Harcama dağılımı görselleştirmesi

### Birikim Hedefi Planlayıcı

Kullanıcı bir hedef tutarı, mevcut birikim ve hedef süresi girer.

Uygulama şunları hesaplar:

- Hedefe kalan tutar
- Aylık gerekli birikim
- Mevcut aylık birikim kapasitesi
- Hedef ilerleme yüzdesi
- Hedef durumu

Hedef durumu şu şekilde sınıflandırılır:

- Completed
- Achievable
- Challenging
- Not Realistic

### Borç Asistanı

Borç asistanı şu bilgileri analiz eder:

- Toplam borç
- Kredi kartı borcu
- Kredi borcu
- Diğer borçlar
- Aylık borç ödemesi
- Borç ödeme oranı
- En büyük borç kaynağı
- Borç risk seviyesi

Risk seviyeleri:

| Borç Ödeme Oranı | Risk Seviyesi |
|---:|---|
| 0-20% | Low |
| 20-35% | Moderate |
| 35-50% | High |
| 50%+ | Critical |

### Gemini Destekli AI Assistant

Kullanıcı doğal dilde finansal sorular sorabilir.

Örnek sorular:

- Bu ay finansal durumum nasıl?
- 3 ayda hedefime ulaşabilir miyim?
- Borç durumum riskli mi?
- Hangi harcamalarımı azaltmalıyım?

Uygulama soruya göre ilgili AI ajanını seçer:

- Budget Analysis Agent
- Saving Goal Agent
- Debt Advisor Agent
- Spending Insight Agent
- Monthly Report Agent

### AI Monthly Report

Tek butonla aylık finans raporu üretilebilir.

Rapor şu başlıkları içerir:

- Genel finansal özet
- Güçlü yönler
- Dikkat edilmesi gereken alanlar
- Birikim hedefi değerlendirmesi
- Borç durumu değerlendirmesi
- Bu ay için net aksiyonlar
- Kısa sonuç

### LocalStorage Desteği

Kullanıcının girdiği finansal veriler tarayıcıda LocalStorage ile saklanır. Sayfa yenilense bile veriler korunur.

---

## AI Yaklaşımı

CepFinans AI, Gemini API’ye ham kullanıcı verisini doğrudan göndermek yerine önce kendi hesaplama motoru ile finansal metrikler üretir.

Genel akış:

```text
Kullanıcı verisi
      ↓
Finansal hesaplama motoru
      ↓
Finansal sağlık skoru
      ↓
Hedef ve borç analizi
      ↓
AI context builder
      ↓
Agent seçimi
      ↓
Gemini API
      ↓
Kişiselleştirilmiş öneri veya rapor


Kullanılan Teknolojiler
Alan	Teknoloji
Frontend	React
Build Tool	Vite
Styling	Tailwind CSS
Grafik	Recharts
AI	Google Gemini API
Veri Saklama	LocalStorage
Dil	JavaScript
Versiyon Kontrol	Git / GitHub

Proje Klasör Yapısı

src/
├── components/
│   ├── AiAssistantPanel.jsx
│   ├── DashboardHeader.jsx
│   ├── DashboardPreview.jsx
│   ├── DebtAssistantCard.jsx
│   ├── ExpenseChart.jsx
│   ├── FinancialDataForm.jsx
│   ├── FinancialSummaryGrid.jsx
│   ├── GoalPlannerCard.jsx
│   ├── MonthlyReportPanel.jsx
│   └── ...
│
├── data/
│   └── sampleFinancialData.js
│
├── pages/
│   ├── Dashboard.jsx
│   └── Home.jsx
│
├── services/
│   ├── geminiService.js
│   └── storageService.js
│
├── utils/
│   ├── aiContextBuilder.js
│   ├── debtAnalyzer.js
│   ├── financeCalculations.js
│   ├── goalPlanner.js
│   └── scoreCalculator.js
│
├── App.jsx
├── main.jsx
└── index.css



Kurulum

Projeyi çalıştırmak için önce bağımlılıkları yükleyin:

npm install

Geliştirme sunucusunu başlatın:

npm run dev

Uygulama varsayılan olarak şu adreste çalışır:

http://localhost:5173

Port doluysa Vite farklı bir port verebilir.

Environment Variables

Gemini API kullanımı için proje ana dizininde .env dosyası oluşturulmalıdır.

VITE_GEMINI_API_KEY=your_api_key_here

.env dosyası GitHub’a gönderilmemelidir. Bu nedenle .gitignore içinde şu satır bulunmalıdır:

.env

Güvenlik notu: Bu proje hackathon MVP kapsamında Gemini API anahtarını frontend environment variable ile kullanmaktadır. Production ortamında API istekleri güvenli bir backend proxy üzerinden yapılmalıdır.

Çalıştırma Akışı
Uygulama açılır.
Demo finansal veriler yüklenir.
Kullanıcı isterse formdan kendi verilerini girer.
Dashboard tüm finansal metrikleri yeniden hesaplar.
Grafikler ve analiz panelleri güncellenir.
Kullanıcı AI Assistant’a soru sorabilir.
Gemini API hesaplanmış finansal context üzerinden cevap üretir.
Kullanıcı aylık finansal rapor oluşturabilir.
Demo Senaryosu

Önerilen demo akışı:

Ana sayfada ürün tanıtımı gösterilir.
Dashboard’a geçilir.
Finansal sağlık skoru ve temel metrikler gösterilir.
Harcama grafikleri incelenir.
Birikim hedefi planlayıcı açıklanır.
Borç asistanı gösterilir.
AI Assistant’a “Bu ay finansal durumum nasıl?” sorusu sorulur.
AI Monthly Report ile aylık rapor üretilir.
Formdan değer değiştirilerek dashboard’un canlı güncellendiği gösterilir.
Gelecek Geliştirmeler
Gemini API key’in backend proxy katmanına taşınması
Node.js + Express backend kurulumu
Kullanıcı giriş sistemi
Veritabanı entegrasyonu
React Router ile çok sayfalı uygulama yapısı
Transaction bazlı gelir-gider modeli
Kategori bazlı bütçe limitleri
Anomali harcama tespiti
PDF rapor export
Zustand ile merkezi state management
Utility fonksiyonları için unit testler
AI cevaplarının JSON formatında kart bazlı gösterimi
Güvenlik ve Sorumluluk Notu

CepFinans AI finansal farkındalık ve kişisel bütçe yönetimi amacıyla geliştirilmiştir. Uygulama yatırım, hisse senedi, kripto para veya kesin getiri tavsiyesi vermez. Üretilen AI cevapları bilgilendirme amaçlıdır.