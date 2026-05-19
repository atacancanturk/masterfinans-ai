<div align="center">

# 💸 MasterFinans AI

### Yapay Zeka Destekli Kişisel Finans Analiz ve Takip Uygulaması

MasterFinans AI; gelir, gider, borç, işlem kayıtları ve birikim hedeflerini analiz ederek kullanıcının finansal durumunu sade, görsel ve aksiyon alınabilir şekilde yorumlayan AI destekli bir kişisel finans asistanıdır.

<br/>

[![React](https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react&logoColor=black)](#)
[![Vite](https://img.shields.io/badge/Vite-Build_Tool-646CFF?style=for-the-badge&logo=vite&logoColor=white)](#)
[![Tailwind](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white)](#)
[![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=node.js&logoColor=white)](#)
[![Gemini](https://img.shields.io/badge/Gemini-AI_Assistant-8E75B2?style=for-the-badge&logo=google&logoColor=white)](#)

</div>

---

## 🔗 Proje Linkleri

| Alan | Bağlantı |
|---|---|
| 🌐 **Canlı Demo** | `https://masterfinans-ai.vercel.app` |
| 🩺 **Backend Health Check** | `https://masterfinans-ai-server.onrender.com/health` |
| 🎬 **1 Dakikalık Demo Videosu** | `BURAYA DEMO VIDEO LINKI EKLENECEK` |
| 💻 **GitHub Repository** | `https://github.com/atacancanturk/masterfinans-ai` |

---

## 🧭 İçindekiler

- [🚀 Proje Özeti](#-proje-özeti)
- [🎯 Çözülen Problem](#-çözülen-problem)
- [✨ Öne Çıkan Özellikler](#-öne-çıkan-özellikler)
- [🧠 Agentic AI Yapısı](#-agentic-ai-yapısı)
- [🏗️ Teknik Mimari](#️-teknik-mimari)
- [🛡️ Güvenli Gemini Backend Proxy](#️-güvenli-gemini-backend-proxy)
- [📊 Finansal Sağlık Skoru](#-finansal-sağlık-skoru)
- [🧪 Demo Akışı](#-demo-akışı)
- [🏆 Yarışma Kriterleriyle Uyum](#-yarışma-kriterleriyle-uyum)
- [⚙️ Kurulum ve Çalıştırma](#️-kurulum-ve-çalıştırma)
- [🚀 Deployment Notları](#-deployment-notları)
- [🧩 Bilinen Sınırlamalar](#-bilinen-sınırlamalar)
- [🛣️ Gelecek Geliştirmeler](#️-gelecek-geliştirmeler)

---

## 🚀 Proje Özeti

> **MasterFinans AI, kullanıcının finansal verilerini sadece listeleyen değil; yorumlayan, puanlayan, riskleri gösteren ve aksiyon öneren bir kişisel finans asistanıdır.**

Uygulama kullanıcının finansal verilerini önce kural tabanlı hesaplama motorundan geçirir. Ardından Google Gemini API destekli AI katmanı, bu hesaplanmış bağlamı yorumlayarak kullanıcıya anlaşılır finansal içgörüler üretir.

### Hızlı Bakış

| Başlık | Açıklama |
|---|---|
| 🎯 **Amaç** | Kullanıcının gelir, gider, borç ve birikim durumunu daha anlaşılır hale getirmek |
| 🧠 **AI Katmanı** | Gemini API destekli finansal analiz ve agentic soru-cevap yapısı |
| 📊 **Analiz Motoru** | Finansal sağlık skoru, borç oranı, tasarruf oranı, hedef analizi |
| 🧾 **Veri Yönetimi** | Transaction ekleme, silme, filtreleme ve localStorage persistence |
| 🛡️ **Güvenlik Yaklaşımı** | Gemini API key frontend’de tutulmaz, backend proxy üzerinden yönetilir |
| 🧪 **Demo Odağı** | Canlı dashboard, AI analyst, financial simulator, aylık rapor |

---

## 🎯 Çözülen Problem

Birçok kullanıcı ay sonunda parasının nereye gittiğini, borç yükünün sürdürülebilir olup olmadığını ve birikim hedeflerine ne kadar yakın olduğunu net şekilde takip edemez.

MasterFinans AI bu problemi şu şekilde çözer:

| Kullanıcı Sorunu | MasterFinans AI Çözümü |
|---|---|
| “Param nereye gidiyor?” | Harcama kategorileri, grafikler ve transaction analizi |
| “Borçlarım riskli mi?” | Borç ödeme oranı ve AI destekli borç yorumu |
| “Birikim hedefime ulaşabilir miyim?” | Hedef tutar, mevcut birikim ve gereken aylık birikim analizi |
| “Bu ay finansal durumum iyi mi?” | 0-100 arası finansal sağlık skoru |
| “Ne yapmam gerekiyor?” | AI destekli haftalık aksiyon önerileri |
| “Büyük harcama yaparsam ne olur?” | Financial Simulator ile senaryo analizi |

---

## ✨ Öne Çıkan Özellikler

<table>
<tr>
<td width="50%">

### 📊 Finansal Dashboard

- Toplam gelir ve gider takibi
- Aylık kalan para hesabı
- Finansal sağlık skoru
- Gider-gelir oranı
- Harcama dağılım grafikleri
- Kategori bazlı bütçe görünümü
- Borç ve birikim özeti

</td>
<td width="50%">

### 🤖 AI Analyst

- Gemini destekli finansal analiz
- Yapılandırılmış AI cevap kartları
- Aylık finansal rapor
- Haftalık aksiyon önerileri
- Riskli alan tespiti
- Agentic soru-cevap sistemi

</td>
</tr>
<tr>
<td width="50%">

### 🧾 Budget & Data Management

- Transaction ekleme
- Transaction silme
- Arama ve filtreleme
- Gelir/gider veri yönetimi
- LocalStorage veri kalıcılığı
- Dashboard ile senkron veri akışı

</td>
<td width="50%">

### 🧮 Financial Simulator

- Büyük harcama senaryosu deneme
- Skor değişimini görme
- Kalan para etkisini hesaplama
- Tasarruf oranı etkisini analiz etme
- Karar öncesi finansal etki tahmini

</td>
</tr>
</table>

---

## 🧠 Agentic AI Yapısı

MasterFinans AI içinde tek bir genel chatbot yerine, kullanıcının sorusuna göre farklı finans ajanlarının devreye girdiği agentic bir yapı kullanılmıştır.

Bu yapı sayesinde AI cevabı daha odaklı, kontrollü ve finansal bağlama uygun hale gelir.

### Kullanılan Ajanlar

| Ajan | Odak Alanı | Örnek Soru |
|---|---|---|
| 💰 **Bütçe Analiz Ajanı** | Gelir, gider, kalan para, tasarruf oranı | “Bu ay finansal durumum nasıl?” |
| 💳 **Borç Danışmanı Ajanı** | Toplam borç, ödeme oranı, borç riski | “Kredi kartı borcum bütçemi zorlar mı?” |
| 🎯 **Birikim Hedefi Ajanı** | Hedef tutar, mevcut birikim, aylık ihtiyaç | “Birikim hedefime ulaşabilir miyim?” |
| 🧾 **Harcama İçgörüsü Ajanı** | Riskli kategoriler, yüksek giderler | “En çok nerede fazla harcıyorum?” |
| 📄 **Aylık Rapor Ajanı** | Aylık finansal özet ve raporlama | “Bu ay için rapor oluştur.” |
| 🧘 **Davranışsal Finans Koçu** | Alışkanlıklar ve haftalık görevler | “Gelecek hafta ne yapmalıyım?” |

### Örnek Agent Routing

```text
Kullanıcı sorusu:
“Bu ay kredi kartı borcum beni zorlar mı?”

Sistem yorumu:
Soru borç, kredi ve ödeme riski bağlamı içeriyor.

Seçilen ajan:
Borç Danışmanı Ajanı

Cevap odağı:
Borç ödeme oranı, aylık yük, risk seviyesi ve uygulanabilir öneriler
```

> Bu yapı, yarışmadaki **Agentic Yapılar** kriterini doğrudan destekler.

---

## 🏗️ Teknik Mimari

MasterFinans AI, frontend, backend proxy, finansal hesaplama motoru ve AI katmanını birlikte kullanan modüler bir MVP mimarisine sahiptir.

```mermaid
flowchart TD
    A[Kullanıcı Verisi] --> B[Zustand Store]
    B --> C[LocalStorage Persistence]
    C --> D[Financial Calculation Engine]
    D --> E[Dashboard Metrics & Charts]
    D --> F[AI Context Builder]
    F --> G[Express Backend Proxy]
    G --> H[Google Gemini API]
    H --> I[Structured AI Response]
    I --> J[AI Analyst Cards]
    I --> K[Monthly Report]
```

### Veri Akışı

| Aşama | Açıklama |
|---|---|
| 1️⃣ Kullanıcı verisi | Gelir, gider, borç ve transaction bilgileri alınır |
| 2️⃣ State management | Veriler Zustand store üzerinde yönetilir |
| 3️⃣ Persistence | Veriler localStorage ile kalıcı hale getirilir |
| 4️⃣ Calculation engine | Finansal skor, oranlar ve analiz metrikleri hesaplanır |
| 5️⃣ AI context | Hesaplanan veriler AI için anlamlı context’e dönüştürülür |
| 6️⃣ Backend proxy | AI istekleri Express backend üzerinden Gemini API’ye iletilir |
| 7️⃣ Structured response | AI cevabı kartlara ayrılabilecek yapıda döner |

---

## 🛡️ Güvenli Gemini Backend Proxy

Projede Gemini API doğrudan frontend üzerinden çağrılmaz.

```mermaid
sequenceDiagram
    participant U as Kullanıcı
    participant F as React Frontend
    participant B as Express Backend
    participant G as Gemini API

    U->>F: Finansal soru sorar
    F->>B: Finansal context + soru gönderir
    B->>B: Validation + rate limit + prompt hazırlığı
    B->>G: Gemini API isteği
    G-->>B: AI cevabı
    B-->>F: Normalize edilmiş response
    F-->>U: Kart bazlı AI analizi gösterir
```

Bu yaklaşım sayesinde:

- Gemini API key frontend bundle içine girmez.
- API key yalnızca backend `.env` dosyasında tutulur.
- CORS kontrolü backend tarafında yapılır.
- Rate limit uygulanabilir.
- AI cevapları backend tarafında normalize edilebilir.
- Canlı ortamda frontend ve backend ayrı deploy edilebilir.

---

## 📊 Finansal Sağlık Skoru

Uygulama kullanıcının finansal durumunu 0 ile 100 arasında bir skorla değerlendirir.

### Skor Hesabında Kullanılan Metrikler

| Metrik | Neden Önemli? |
|---|---|
| Aylık gelir | Kullanıcının temel finansal kapasitesini gösterir |
| Aylık gider | Harcama yükünü gösterir |
| Aylık kalan para | Nakit akışının sağlıklı olup olmadığını gösterir |
| Tasarruf oranı | Kullanıcının birikim potansiyelini gösterir |
| Borç ödeme oranı | Borç yükünün bütçeye etkisini gösterir |
| Temel gider yükü | Zorunlu harcamaların ağırlığını gösterir |
| Birikim hedefi | Kullanıcının hedefe ilerleme durumunu gösterir |

### Skor Aralıkları

| Skor | Durum | Yorum |
|---:|---|---|
| 🟢 80 - 100 | Sağlıklı | Bütçe dengesi güçlüdür |
| 🟡 60 - 79 | Dengeli | Genel durum yönetilebilir seviyededir |
| 🟠 40 - 59 | Riskli | Harcama veya borç yükü dikkat gerektirir |
| 🔴 0 - 39 | Kritik | Finansal baskı yüksektir, aksiyon alınmalıdır |

> Bu skor yatırım tavsiyesi değildir. Kullanıcıya bütçe farkındalığı kazandırmak için hazırlanmış analiz çıktısıdır.

---

## 🧪 Demo Akışı

Jüri demosu için önerilen akış:

| Süre | Ekran | Gösterilecek Değer |
|---|---|---|
| 0-10 sn | Landing Page | Projenin amacı ve problemi |
| 10-25 sn | Dashboard | Gelir, gider, kalan para, finansal sağlık skoru |
| 25-35 sn | Harcama Grafikleri | Kategori dağılımı ve riskli harcamalar |
| 35-45 sn | Manage Data | Transaction ekleme ve verinin güncellenmesi |
| 45-55 sn | AI Analyst | Gemini destekli finansal soru-cevap |
| 55-60 sn | Agentic AI | Seçilen ajan ve aylık rapor gösterimi |

### Denenebilecek AI Soruları

```text
Bu ay finansal durumum nasıl?
```

```text
Kredi kartı borcum bütçemi zorlar mı?
```

```text
Birikim hedefime ulaşmak için ne yapmalıyım?
```

```text
Hangi harcama kategorilerinde dikkatli olmalıyım?
```

```text
Gelecek ay için bana haftalık bir finans planı çıkarır mısın?
```

---

## 🏆 Yarışma Kriterleriyle Uyum

| Kriter | Projede Karşılığı |
|---|---|
| ✅ **Kullanıcı Değeri** | Kişisel bütçe takibi, borç yönetimi ve birikim planlama gibi gerçek kullanıcı problemlerini hedefler |
| ✅ **Teknik Puan** | React, Vite, Zustand, Recharts, Express backend, Gemini proxy, validation ve rate limit birlikte kullanılmıştır |
| ✅ **Performans ve Doğruluk** | AI cevabı yalnızca serbest metne dayanmaz; önce hesaplama motoru ile üretilen finansal context kullanılır |
| ✅ **Agentic Yapılar** | Soru tipine göre farklı finans ajanları devreye girer |
| ✅ **Yenilikçilik** | Finansal sağlık skoru, simulator, AI analyst ve agentic yapı tek ürün deneyiminde birleşir |
| ✅ **Kullanıcı Dostu Çalışma** | Dashboard, grafikler, kartlar, filtreler ve sade kullanıcı akışı bulunur |
| ✅ **Takım Çalışması** | Proje bireysel geliştirilmiş; roller solo development breakdown ile ayrıştırılmıştır |
| ✅ **Sunum ve İletişim** | README, demo akışı, canlı link ve demo videosu ile jüriye açık şekilde aktarılabilir |

---

## 🧰 Kullanılan Teknolojiler

| Alan | Teknoloji |
|---|---|
| Frontend | React |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| Routing | React Router |
| State Management | Zustand |
| Grafikler | Recharts |
| AI Model | Google Gemini API |
| Backend | Node.js + Express |
| API Güvenliği | Backend Proxy Layer |
| Middleware | Helmet, CORS, Rate Limit |
| Validation | Zod |
| Veri Saklama | LocalStorage |
| Dil | JavaScript |
| Versiyon Kontrol | Git / GitHub |

---

## 🗂️ Sayfa Yapısı

| Route | Açıklama |
|---|---|
| `/` | Landing page |
| `/dashboard` | Finansal dashboard |
| `/ai-analyst` | AI asistan, finansal analiz ve aylık rapor alanı |
| `/manage-data` | Gelir, gider, borç ve transaction yönetimi |

---

## 📁 Proje Klasör Yapısı

```text
cepfinans-ai/
│
├── server/
│   ├── middleware/
│   │   └── rateLimiter.js
│   │
│   ├── routes/
│   │   └── aiRoutes.js
│   │
│   ├── services/
│   │   ├── agentPromptFactory.js
│   │   └── geminiService.js
│   │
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
```

---

## ⚙️ Kurulum ve Çalıştırma

<details>
<summary><strong>Projeyi lokal ortamda çalıştırmak için adımlar</strong></summary>

<br/>

Projeyi klonlayın:

```bash
git clone https://github.com/atacancanturk/masterfinans-ai.git
```

Proje klasörüne girin:

```bash
cd masterfinans-ai/cepfinans-ai
```

Frontend bağımlılıklarını yükleyin:

```bash
npm install
```

Backend bağımlılıklarını yükleyin:

```bash
cd server
npm install
```

Backend’i çalıştırın:

```bash
npm run dev
```

Frontend’i ayrı terminalde çalıştırın:

```bash
npm run dev
```

Frontend genellikle şu adreste çalışır:

```text
http://localhost:5173
```

Backend varsayılan olarak şu adreste çalışır:

```text
http://localhost:5000
```

</details>

---

## 🔐 Environment Variables

### Frontend `.env`

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Canlı ortam örneği:

```env
VITE_API_BASE_URL=https://your-backend-url.onrender.com/api
```

### Backend `server/.env`

```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=5000
CLIENT_ORIGIN=http://localhost:5173
NODE_ENV=development
```

Canlı ortam örneği:

```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=5000
CLIENT_ORIGIN=https://your-frontend-url.vercel.app
NODE_ENV=production
```

> Gerçek `.env` dosyaları GitHub’a gönderilmemelidir.

---

## 🩺 Health Check

Backend çalıştığında health check endpoint’i:

```text
http://localhost:5000/health
```

Beklenen örnek çıktı:

```json
{
  "status": "ok",
  "service": "MasterFinans AI Backend",
  "version": "1.0.0",
  "environment": "development"
}
```

---

## 🧪 Test ve Build Komutları

```bash
npm run test
```

```bash
npm run test:run
```

```bash
npm run build
```

```bash
npm run preview
```

> Gelecek geliştirmelerde özellikle finansal hesaplama motoru, skor hesaplama, borç analizi ve transaction hesaplamaları için unit test kapsamı artırılabilir.

---

## 🚀 Deployment Notları

Önerilen canlı ortam yapısı:

| Katman | Önerilen Platform |
|---|---|
| Frontend | Vercel / Netlify |
| Backend | Render / Railway |
| AI Provider | Google Gemini API |

Production ortamında dikkat edilmesi gerekenler:

- `GEMINI_API_KEY` sadece backend ortam değişkenlerinde tutulmalıdır.
- Frontend tarafında sadece `VITE_API_BASE_URL` kullanılmalıdır.
- Backend `CLIENT_ORIGIN` değeri canlı frontend URL’i ile aynı olmalıdır.
- `/health` endpoint canlı ortamda test edilmelidir.
- AI istekleri canlı ortamda CORS hatası vermeden çalışmalıdır.

---

## 👤 Solo Development Role Breakdown

Bu proje bireysel olarak geliştirilmiştir. Takım içi roller tek kişi tarafından ayrıştırılarak yürütülmüştür.

| Rol | Yapılan İş |
|---|---|
| 🎯 Product Owner | Problem tanımı, kullanıcı akışı ve demo senaryosu oluşturuldu |
| 🎨 Frontend Developer | React arayüzü, sayfa yapısı, dashboard, grafikler ve veri yönetimi geliştirildi |
| 🧩 Backend Developer | Express backend, Gemini proxy, CORS, rate limit ve health endpoint hazırlandı |
| 🧠 AI Engineer | Agent prompt yapısı, Gemini entegrasyonu ve structured AI response mantığı kuruldu |
| 🧪 QA / Tester | Manuel testler, demo akışı, veri senaryoları ve deploy kontrolleri yapıldı |

---

## 🛡️ Güvenlik ve Sorumluluk Notu

MasterFinans AI yatırım, hisse senedi, kripto para, altın, döviz veya kesin getiri tavsiyesi vermez.

Uygulama yalnızca:

- Bütçe farkındalığı
- Kişisel finans yönetimi
- Harcama analizi
- Borç ve birikim planlama
- Eğitim ve demo amaçlı finansal içgörü

sağlamak için geliştirilmiştir.

> AI çıktıları bilgilendirme amaçlıdır. Kullanıcılar finansal kararlarını yalnızca bu çıktılara dayanarak vermemelidir.

---

## 🧩 Bilinen Sınırlamalar

Bu proje hackathon MVP kapsamında geliştirilmiştir.

| Sınırlama | Açıklama |
|---|---|
| Authentication yok | Kullanıcı hesabı sistemi henüz eklenmemiştir |
| LocalStorage kullanımı | Veriler şimdilik tarayıcı üzerinde saklanır |
| Gerçek banka entegrasyonu yok | Finansal veriler banka API’lerinden otomatik çekilmez |
| Database yok | Kullanıcı bazlı kalıcı veri saklama gelecek geliştirme olarak planlanmıştır |
| Simulator basit | Financial simulator temel senaryo etkisi hesaplar |
| AI bilgilendirme amaçlıdır | Kesin finansal danışmanlık değildir |

Bu sınırlamalar bilinçli MVP kararlarıdır. Öncelik, kısa sürede çalışan ve kullanıcı değerini gösterebilen bir ürün ortaya çıkarmaktır.

---

## 🛣️ Gelecek Geliştirmeler

| Öncelik | Geliştirme |
|---|---|
| Yüksek | Kullanıcı hesabı ve authentication |
| Yüksek | Database entegrasyonu ve kullanıcı bazlı veri saklama |
| Orta | PDF finansal rapor export |
| Orta | Daha gelişmiş transaction filtreleri |
| Orta | Tarih aralığına göre finansal analiz |
| Orta | Budget limit customization |
| Orta | Abonelik ve tekrar eden gider tespiti |
| Orta | Gelişmiş anomaly detection |
| Uzun Vade | Gerçek banka API entegrasyonu |
| Uzun Vade | Çoklu dil desteği |
| Uzun Vade | Deployment pipeline iyileştirmeleri |

---

## ✅ Sonuç

MasterFinans AI; kişisel finans yönetimini daha anlaşılır, görsel ve aksiyon alınabilir hale getirmek için geliştirilmiş yapay zeka destekli bir finans asistanıdır.

Proje; finansal hesaplama motoru, dashboard, transaction yönetimi, Gemini backend proxy, agentic AI yapısı ve aylık raporlama özelliklerini tek bir MVP içinde birleştirir.

> Temel hedef, kullanıcının finansal durumunu sadece görmekle kalmayıp, ne yapması gerektiğini de daha net anlamasını sağlamaktır.

---

<div align="center">

### MasterFinans AI  
**Finansal farkındalık için AI destekli karar destek aracı**

</div>
