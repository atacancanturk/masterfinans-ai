# MasterFinans AI

**MasterFinans AI**, kullanıcıların gelir, gider, borç, işlem kayıtları ve birikim hedeflerini analiz eden; finansal sağlık skoru hesaplayan; yapay zeka destekli finans ajanlarıyla kişiselleştirilmiş öneriler, risk analizleri, finansal simülasyonlar ve haftalık aksiyon planları üreten bir kişisel finans karar destek platformudur.

Bu proje, klasik bir bütçe takip uygulamasından daha ileri giderek finansal verileri anlamlı metriklere dönüştürür, kullanıcıya finansal durumunu anlaşılır şekilde gösterir ve AI ajanlarıyla uygulanabilir karar desteği sağlar.

> Not: Proje geliştirme sürecinde farklı bir isimle başlamış, final ürün markası **MasterFinans AI** olarak güncellenmiştir.

---

## Problem

Kullanıcılar çoğu zaman gelirlerini, giderlerini, borçlarını ve birikim hedeflerini ayrı ayrı takip eder. Ancak bu verileri birlikte değerlendirip şu sorulara net cevap vermek zor olabilir:

- Bu ay finansal durumum gerçekten iyi mi?
- Borç oranım riskli mi?
- Birikim hedefime ulaşabilir miyim?
- Hangi harcamalarımı azaltmalıyım?
- Büyük bir harcama yaparsam finansal sağlığım nasıl etkilenir?
- Harcamalarımda olağandışı veya mükerrer kayıt var mı?

MasterFinans AI bu problemi, finansal hesaplama motoru ve AI destekli analiz sistemiyle tek bir panelde çözmeyi hedefler.

---

## Çözüm

MasterFinans AI, kullanıcının finansal verilerini önce deterministic yani kural tabanlı hesaplama motorundan geçirir. Daha sonra bu hesaplanmış güvenilir finansal context, backend üzerinde çalışan agent prompt routing sistemiyle uygun finans ajanına gönderilir.

Temel yaklaşım:

```text
Kullanıcı İşlemleri / Finansal Veriler
    ↓
Zustand Store + LocalStorage Persistence
    ↓
Financial Calculation Engine
    ↓
Dashboard Metrics & Charts
    ↓
AI Context Builder
    ↓
Express Backend Proxy
    ↓
Agent Prompt Factory
    ↓
Gemini API
    ↓
Structured AI Response
    ↓
Recommendations + Weekly Missions + Monthly Report

Ana Özellikler
Finansal Dashboard
Toplam gelir, toplam gider ve kalan para gösterimi
Finansal sağlık skoru
Borç ödeme oranı
Birikim oranı
Temel gider oranı
Harcama dağılımı grafikleri
En yüksek harcama kategorisi
Riskli harcama alanları
Kategori limit takipleri
Transaction Management

Kullanıcı finansal işlemlerini ekleyebilir, düzenleyebilir ve silebilir.

Desteklenen işlem tipleri:
Gelir:
- Maaş
- Ek Gelir

Gider:
- Kira
- Market
- Ulaşım
- Faturalar
- Eğlence
- Eğitim
- Sağlık
- Alışveriş
- Diğer

Borç:
- Borç Ödemesi

Transaction type/category uyumu korunur. Örneğin kullanıcı gelir işlemi seçtiğinde sadece gelir kategorileri görünür.

Dashboard Sync
Transaction kayıtları finansal veriye dönüştürülür ve dashboard metrikleri güncellenir.

Transactions
    ↓
transactionToFinancialData
    ↓
financialData
    ↓
Dashboard + AI Context


AI Analyst Page

AI Analyst sayfası, kullanıcının mevcut finansal context’i üzerinden kişiselleştirilmiş finansal cevaplar üretir.

Örnek sorular:

Bu ay finansal durumum nasıl?
Borç durumum riskli mi?
Birikim hedefime ulaşabilir miyim?
Hangi harcamalarımı azaltmalıyım?


Agentic AI Yapısı

MasterFinans AI tek bir genel prompt ile çalışmaz. Kullanıcının sorusuna göre ilgili finans ajanı seçilir.

Desteklenen ajanlar:

Bütçe Analiz Ajanı
Borç Danışmanı Ajanı
Birikim Hedefi Ajanı
Harcama İçgörüsü Ajanı
Aylık Rapor Ajanı
Davranışsal Finans Koçu

Agent akışı:

User Question
    ↓
Agent Detection
    ↓
Selected Agent
    ↓
Agent-Specific Prompt
    ↓
Financial Context
    ↓
Gemini API
    ↓
Structured AI Response
    ↓
Recommendations + Weekly Missions

AI cevabının üzerinde seçilen ajan, kullanılan context ve risk odağı kullanıcıya gösterilir.

Örnek:

Seçilen Ajan: Borç Danışmanı Ajanı
Kullanılan Context: toplam borç, aylık borç ödemesi, borç ödeme oranı
Risk Odağı: Borç baskısı ve ödeme sürdürülebilirliği

Structured AI Response

AI Assistant cevapları düz metin olarak değil, yapılandırılmış JSON formatında alınır ve kart bazlı gösterilir.

Beklenen response alanları:

summary
riskLevel
findings
recommendations
weeklyActionPlan
weeklyMissions
warning
agentDecision

Backend tarafında response normalizer kullanılır. Böylece AI eksik veya bozuk JSON döndürse bile frontend arayüzü bozulmaz.

Weekly Missions

AI Finans Koçu, kullanıcıya haftalık küçük finansal görevler üretir.

Örnek görevler:

Bu hafta en yüksek harcama kategorini kontrol et.
Bir gereksiz harcamayı azalt veya ertele.
Birikim hedefin için küçük bir tutar ayır.

Görevler localStorage üzerinde saklanır. Kullanıcı görevleri tamamladıkça puan kazanır ve ilerleme çubuğu güncellenir.

Monthly Report

Kullanıcı mevcut finansal durumuna göre AI destekli aylık finans raporu oluşturabilir.

Rapor içeriği:

Genel finansal özet
Güçlü yönler
Dikkat edilmesi gereken alanlar
Birikim hedefi değerlendirmesi
Borç durumu değerlendirmesi
Bu ay için 3 net aksiyon
Kısa sonuç

Gemini API kotası dolduğunda aylık rapor için güvenli hesaplama motoru özeti gösterilebilir.

Financial Simulator

Kullanıcı büyük bir harcama senaryosu girerek finansal skorunun nasıl etkileneceğini görebilir.

Örnek:

Senaryo: Laptop satın alma
Ek harcama: 30.000 TL

Simulator şu bilgileri gösterir:

Mevcut skor
Simüle skor
Kalan para
Bütçe pozitif/negatif durumu
Anomaly Detection

Transaction kayıtları otomatik olarak analiz edilir.

Tespit edilen durumlar:

Yüksek tutarlı harcama
Olası mükerrer işlem

Örnek:

Aynı tarih, aynı başlık, aynı tutar ve aynı işlem tipiyle girilen iki kayıt olası mükerrer işlem olarak işaretlenir.
CSV Export

Kullanıcı transaction kayıtlarını CSV formatında dışa aktarabilir.

CSV çıktısı:

Sıra No
İşlem Adı
Kategori
Tutar (TL)
İşlem Tipi
Tarih

Dosya adı örneği:

masterfinans-islem-kayitlari-2026-05-18.csv
Teknik Mimari
Frontend
React
Vite
React Router
Tailwind CSS
Zustand
Recharts
LocalStorage Persistence
Vitest
Backend
Node.js
Express
Gemini API SDK
Helmet
CORS
express-rate-limit
Zod
dotenv
AI Katmanı
Gemini API
Backend Proxy
Agent Prompt Factory
Structured JSON Response
AI Response Normalizer
Timeout
Retry
Quota Handling
Klasör Yapısı

Projenin genel yapısı:

masterfinans/
├── public/
│   ├── favicon.ico
│   ├── masterfinans-logo-64.png
│   ├── masterfinans-logo-192.png
│   ├── masterfinans-logo-512.png
│   └── site.webmanifest
│
├── server/
│   ├── middleware/
│   │   ├── rateLimiter.js
│   │   └── validateRequest.js
│   ├── routes/
│   │   └── aiRoutes.js
│   ├── services/
│   │   ├── agentPromptFactory.js
│   │   └── geminiService.js
│   ├── utils/
│   │   ├── aiResponseNormalizer.js
│   │   ├── errorHelpers.js
│   │   └── fallbackAIResponses.js
│   ├── .env.example
│   ├── index.js
│   └── package.json
│
├── src/
│   ├── components/
│   │   ├── ai-analyst/
│   │   ├── dashboard/
│   │   ├── manage-data/
│   │   └── ...
│   ├── data/
│   ├── layouts/
│   ├── pages/
│   ├── services/
│   ├── store/
│   ├── tests/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
│
├── .env.example
├── .gitignore
├── package.json
└── README.md
Güvenlik Yaklaşımı

MasterFinans AI’da Gemini API key frontend tarafında tutulmaz.

Doğru mimari:

React Frontend
    ↓
Express Backend Proxy
    ↓
Gemini API

Frontend yalnızca kendi backend endpointlerine istek atar.

Güvenlik önlemleri:

Gemini API key sadece server/.env içinde tutulur.
Frontend bundle içinde API key bulunmaz.
Backend CORS izin verilen origin listesine göre çalışır.
Helmet ile temel HTTP security headers eklenir.
AI endpointleri rate limit ile korunur.
Request body Zod ile doğrulanır.
Gerçek .env dosyaları GitHub’a gönderilmez.
Hata mesajları kullanıcı dostu hale getirilmiştir.
AI Doğruluk Yaklaşımı

Finansal hesaplamalar Gemini’ye bırakılmaz.

Önce uygulama kendi finansal hesaplama motoru ile şu metrikleri üretir:

Toplam gelir
Toplam gider
Kalan para
Tasarruf oranı
Borç ödeme oranı
Temel gider oranı
Finansal sağlık skoru
Birikim hedefi durumu

Daha sonra Gemini yalnızca bu hesaplanmış context’i yorumlar.

Bu yaklaşımın avantajı:

AI sayı uydurmaz.
Finansal matematik deterministic utility fonksiyonlarıyla yapılır.
AI sadece açıklama, yorum ve aksiyon planı üretir.
Backend API Endpoints
Health Check
GET /health

Örnek response:

{
  "status": "ok",
  "service": "MasterFinans AI Backend",
  "version": "1.0.0",
  "environment": "development",
  "uptime": 120.5,
  "timestamp": "2026-05-18T12:00:00.000Z"
}
Financial Advice
POST /api/financial-advice

Request body:

{
  "question": "Borç durumum riskli mi?",
  "selectedAgent": "Borç Danışmanı Ajanı",
  "financialContext": {}
}

Response:

{
  "data": {
    "summary": "...",
    "riskLevel": "low",
    "findings": [],
    "recommendations": [],
    "weeklyActionPlan": [],
    "weeklyMissions": [],
    "warning": "...",
    "agentDecision": {
      "agentName": "Borç Danışmanı Ajanı",
      "contextItems": [],
      "riskFocus": "Borç baskısı ve ödeme sürdürülebilirliği"
    }
  }
}
Monthly Report
POST /api/monthly-report

Request body:

{
  "financialContext": {}
}

Response:

{
  "report": "### 1. Genel Finansal Özet..."
}
Environment Variables
Frontend .env.example
VITE_API_BASE_URL=http://localhost:5000/api

Production örneği:

VITE_API_BASE_URL=https://your-backend-domain.com/api
Backend server/.env.example
GEMINI_API_KEY=your_gemini_api_key_here
PORT=5000
CLIENT_ORIGIN=http://localhost:5173,http://localhost:5174,http://localhost:5175
AI_TIMEOUT_MS=25000
NODE_ENV=development

Production örneği:

GEMINI_API_KEY=your_real_gemini_api_key
PORT=5000
CLIENT_ORIGIN=https://masterfinans.online,https://www.masterfinans.online
AI_TIMEOUT_MS=25000
NODE_ENV=production
Kurulum
1. Repository’yi klonla
git clone <repository-url>
cd masterfinans
2. Frontend bağımlılıklarını kur
npm install
3. Backend bağımlılıklarını kur
cd server
npm install
cd ..
4. Environment dosyalarını oluştur

Frontend için:

cp .env.example .env

Backend için:

cp server/.env.example server/.env

server/.env içine gerçek Gemini API key eklenmelidir:

GEMINI_API_KEY=your_real_gemini_api_key
Çalıştırma
Backend’i başlat
cd server
npm run dev

veya production start:

npm start

Backend varsayılan olarak şu adreste çalışır:

http://localhost:5000

Health endpoint:

http://localhost:5000/health
Frontend’i başlat

Yeni terminalde:

npm run dev

Frontend varsayılan olarak şu adreste çalışır:

http://localhost:5173
Testler

Projede Vitest ile temel utility testleri yazılmıştır.

Test edilen alanlar:

Finansal hesaplama fonksiyonları
Finansal sağlık skoru
Transaction verisinin financialData formatına dönüştürülmesi
Anomaly detection

Testleri çalıştırmak için:

npm run test:run

Beklenen sonuç:

Test Files  4 passed
Tests       16 passed
Build

Frontend production build almak için:

npm run build

Build çıktısı:

dist/

Preview için:

npm run preview
Demo Akışı

Önerilen yarışma demosu 3-5 dakika arasında tutulmalıdır.

1. Problem

Kullanıcılar gelir, gider, borç ve birikim hedeflerini ayrı ayrı takip ederken finansal kararlarını bütünsel olarak değerlendiremiyor.

2. Çözüm

MasterFinans AI, finansal verileri hesaplama motoruyla analiz eden ve AI ajanlarıyla kişiselleştirilmiş öneriler, anomaliler ve haftalık görevler üreten bir finansal karar destek sistemidir.

3. Dashboard

Gösterilecekler:

Toplam gelir
Toplam gider
Kalan para
Finansal sağlık skoru
Harcama dağılımı
Kategori limitleri
Anomaly detection
Birikim hedefi
Borç analizi
4. Manage Data

Gösterilecekler:

Yeni transaction ekleme
Type/category uyumu
CSV export
Dashboard senkronizasyonu
5. AI Analyst

Örnek soru:

Borç durumum riskli mi?

Gösterilecekler:

Seçilen ajan
Agent Decision Card
Structured AI response
Findings
Recommendations
Weekly action plan
Weekly missions
6. Financial Simulator

Örnek senaryo:

30.000 TL laptop satın alma

Gösterilecekler:

Mevcut skor
Simüle skor
Kalan para
Bütçe pozitif/negatif durumu
7. Teknik Mimari
React Frontend
    ↓
Zustand Store
    ↓
Financial Calculation Engine
    ↓
Express Backend Proxy
    ↓
Agent Prompt Factory
    ↓
Gemini API
8. Kapanış

MasterFinans AI, kişisel finans verilerini sadece gösteren değil; analiz eden, riskleri tespit eden ve kullanıcıyı haftalık aksiyonlarla yönlendiren AI destekli bir karar destek sistemidir.