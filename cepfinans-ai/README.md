# CepFinans AI

CepFinans AI, kullanıcıların gelir, gider, borç, işlem kayıtları ve birikim hedeflerini analiz eden yapay zeka destekli kişisel finans asistanıdır.

Uygulama, kullanıcının finansal verilerini önce kural tabanlı hesaplama motorundan geçirir; ardından finansal sağlık skoru, borç ödeme oranı, birikim hedefi durumu, riskli harcama kategorileri, transaction özetleri ve aylık finansal rapor gibi sonuçlar üretir. Gemini API entegrasyonu, güvenli Express backend proxy üzerinden çalışır.

> Not: CepFinans AI yatırım, hisse senedi, kripto para veya kesin getiri tavsiyesi vermez. Uygulama yalnızca eğitim, bütçe farkındalığı ve kişisel finans yönetimi amacıyla geliştirilmiştir.

---

## Proje Amacı

Birçok kullanıcı ay sonunda parasının nereye gittiğini anlamakta, borç yükünü değerlendirmekte ve birikim hedeflerinin gerçekçi olup olmadığını görmekte zorlanır.

CepFinans AI bu problemi çözmek için:

- Gelir ve giderleri analiz eder.
- Finansal sağlık skoru hesaplar.
- Transaction kayıtlarını yönetir.
- Harcama kategorilerini görselleştirir.
- Riskli harcama alanlarını tespit eder.
- Borç ödeme oranını ve borç risk seviyesini analiz eder.
- Birikim hedefinin ulaşılabilir olup olmadığını hesaplar.
- Gemini destekli AI ajanları ile kişiselleştirilmiş öneriler üretir.
- Aylık finansal rapor oluşturur.
- Veri yönetimi ekranındaki transaction işlemlerini dashboard ve AI context ile senkronize eder.

---

## Ana Özellikler

### Premium Finansal Dashboard

Dashboard sayfası kullanıcının finansal durumunu hızlıca anlaması için tasarlanmıştır.

Öne çıkan bileşenler:

- Toplam gelir kartı
- Toplam gider kartı
- Kalan para / birikim kartı
- Gider / gelir oranı progress bar
- Donut chart ile harcama dağılımı
- En yüksek harcama kategorisi
- Kategori limit tracker
- Circular financial health gauge
- Mini AI insight feed
- Birikim hedefi planlayıcı
- Borç asistanı

---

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
| 80-100 | Sağlıklı |
| 60-79 | Dengeli |
| 40-59 | Riskli |
| 0-39 | Kritik |

---

### AI Analyst & Decision Center

AI Analyst sayfası, kullanıcının finansal durumunu yapay zeka destekli karar merkezine dönüştürür.

Bu sayfada:

- Proactive insight cards
- Financial simulator
- Gemini chat interface
- Structured AI response cards
- Monthly AI report

bulunur.

AI Assistant cevapları düz metin olarak değil, yapılandırılmış JSON formatında alınır ve şu kartlara ayrılır:

- Genel özet
- Risk seviyesi
- Önemli bulgular
- Uygulanabilir öneriler
- Haftalık aksiyon planı
- Dikkat notu

---

### Financial Simulator

Kullanıcı olası bir harcamayı simüle edebilir.

Örneğin:

```text
30.000 TL laptop satın alma

Simülatör şu etkileri gösterir:

Mevcut finansal sağlık skoru
Simüle edilmiş finansal sağlık skoru
Skor değişimi
Simüle kalan para
Simüle birikim oranı
Budget & Data Management

Manage Data sayfası gelir, gider, borç ve transaction kayıtlarını yönetmek için kullanılır.

Özellikler:

Transaction ekleme
Transaction düzenleme
Transaction silme
Transaction arama
Transaction type filtreleme
Transaction reset
Transaction localStorage persistence
Gelir / gider / borç transaction özetleri
Transaction → dashboard sync
Transaction → AI context sync
Financial data form validation
Animated toast notifications


Gemini Backend Proxy

Gemini API key frontend tarafında tutulmaz.

Mimari:

React Frontend → Express Backend Proxy → Gemini API

Bu yapı sayesinde:

API key tarayıcı bundle içine girmez.
Frontend sadece backend endpointlerine istek atar.
AI servisleri daha güvenli ve production mimarisine daha yakın çalışır.

Backend endpointleri:

POST /api/financial-advice
POST /api/monthly-report
Sayfa Yapısı
/              → Landing Page
/dashboard     → Premium finansal dashboard
/ai-analyst    → AI Asistan ve karar merkezi
/manage-data   → Bütçe ve veri yönetimi
Kullanılan Teknolojiler
Alan	Teknoloji
Frontend	React
Build Tool	Vite
Styling	Tailwind CSS
Routing	React Router
State Management	Zustand
Grafik	Recharts
AI	Google Gemini API
Backend	Node.js + Express
Backend Security	API Proxy Layer
Data Persistence	LocalStorage
Dil	JavaScript
Versiyon Kontrol	Git / GitHub
Proje Klasör Yapısı
cepfinans-ai/
├── server/
│   ├── routes/
│   │   └── aiRoutes.js
│   ├── services/
│   │   └── geminiService.js
│   ├── index.js
│   ├── package.json
│   └── .env.example
│
├── src/
│   ├── components/
│   │   ├── ai-analyst/
│   │   ├── dashboard/
│   │   ├── manage-data/
│   │   └── ...
│   │
│   ├── data/
│   │   ├── sampleFinancialData.js
│   │   └── sampleTransactions.js
│   │
│   ├── layouts/
│   │   └── SaasLayout.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── AiAnalystPage.jsx
│   │   └── ManageDataPage.jsx
│   │
│   ├── services/
│   │   ├── geminiService.js
│   │   ├── storageService.js
│   │   └── transactionStorageService.js
│   │
│   ├── store/
│   │   ├── useFinancialStore.js
│   │   └── useTransactionStore.js
│   │
│   ├── utils/
│   │   ├── aiContextBuilder.js
│   │   ├── debtAnalyzer.js
│   │   ├── financeCalculations.js
│   │   ├── goalPlanner.js
│   │   ├── scoreCalculator.js
│   │   ├── transactionCalculations.js
│   │   └── transactionToFinancialData.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
├── .env.example
└── README.md
Kurulum

Projeyi klonladıktan sonra frontend bağımlılıklarını yükleyin:

npm install

Backend bağımlılıklarını yükleyin:

cd server
npm install
Environment Variables
Frontend

Proje ana dizininde .env oluşturulabilir:

VITE_API_BASE_URL=http://localhost:5000/api

Bu değer opsiyoneldir. Tanımlanmazsa frontend varsayılan olarak şu adresi kullanır:

http://localhost:5000/api
Backend

server/.env dosyası oluşturulmalıdır:

GEMINI_API_KEY=your_gemini_api_key_here
PORT=5000

Gerçek .env dosyaları GitHub’a gönderilmemelidir.

Çalıştırma

Projeyi çalıştırmak için iki terminal gerekir.

Terminal 1 — Backend
cd server
npm run dev

Backend şu adreste çalışır:

http://localhost:5000

Test endpoint:

http://localhost:5000/

Beklenen cevap:

{
  "message": "CepFinans AI backend is running."
}
Terminal 2 — Frontend
npm run dev

Frontend genellikle şu adreste çalışır:

http://localhost:5173

Vite port doluysa farklı port verebilir.

Demo Akışı

Önerilen demo sırası:

Landing page açılır.
Dashboard sayfasına geçilir.
Gelir, gider, kalan para ve finansal sağlık skoru gösterilir.
Donut chart ve category limit tracker açıklanır.
Financial health gauge gösterilir.
AI Analyst sayfasına geçilir.
Proactive insight cards açıklanır.
Financial simulator ile örnek büyük harcama senaryosu denenir.
AI Assistant’a “Bu ay finansal durumum nasıl?” sorusu sorulur.
Structured AI response cards gösterilir.
Monthly Report oluşturulur.
Manage Data sayfasına geçilir.
Yeni transaction eklenir.
Dashboard’a dönülüp metriklerin değiştiği gösterilir.
Transaction edit/delete/filter özellikleri gösterilir.
Teknik Mimari

Genel akış:

User Input / Transactions
        ↓
Zustand Store
        ↓
LocalStorage Persistence
        ↓
Financial Calculation Engine
        ↓
Dashboard Metrics & Charts
        ↓
AI Context Builder
        ↓
Express Backend Proxy
        ↓
Gemini API
        ↓
Structured AI Response / Monthly Report
Güvenlik Notu

Gemini API key frontend tarafında tutulmaz. API key yalnızca backend .env dosyasında saklanır. Frontend, AI isteklerini Express backend proxy üzerinden gönderir.

Bu yapı hackathon MVP için güvenlik seviyesini artırır ve production mimarisine daha yakın bir yaklaşım sağlar.

Bilinen Sınırlamalar
Kullanıcı authentication sistemi henüz yoktur.
Veriler şimdilik localStorage ile saklanır.
Transaction edit/delete işlemleri local kullanıcı verisi üzerinde çalışır.
Gerçek banka entegrasyonu yoktur.
Financial simulator basit senaryo etkisi hesaplar, gelişmiş tahmin modeli değildir.
AI cevapları bilgilendirme amaçlıdır, yatırım tavsiyesi değildir.
Gelecek Geliştirmeler
Kullanıcı hesabı ve authentication
Database entegrasyonu
Transaction filtrelerinde tarih aralığı desteği
Transaction edit formunda daha gelişmiş validation
PDF finansal rapor export
AI monthly report için indirilebilir çıktı
Budget limit customization
Subscription waste detection için gerçek abonelik modeli
Advanced anomaly detection
Unit testler
Deployment: frontend + backend ayrı ortamlarda yayınlama