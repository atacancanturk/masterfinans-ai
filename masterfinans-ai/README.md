# MasterFinans AI

> Yapay zeka destekli kişisel finans analiz ve takip uygulaması

MasterFinans AI; kullanıcıların gelir, gider, borç, işlem kayıtları ve birikim hedeflerini analiz ederek finansal durumlarını daha anlaşılır hale getiren yapay zeka destekli bir kişisel finans asistanıdır.

Uygulama, kullanıcının finansal verilerini önce kural tabanlı hesaplama motorundan geçirir; ardından finansal sağlık skoru, borç ödeme oranı, birikim hedefi durumu, riskli harcama kategorileri, transaction özetleri ve aylık finansal rapor gibi çıktılar üretir.

Yapay zeka tarafında Google Gemini API kullanılmıştır. Gemini API anahtarı frontend tarafında tutulmaz; istekler güvenli bir Express backend proxy üzerinden yönetilir.

---

## Proje Linkleri

| Bağlantı | Link |
|---|---|
| Canlı Demo | `BURAYA CANLI FRONTEND LINKI EKLENECEK` |
| Backend Health Check | `BURAYA BACKEND /health LINKI EKLENECEK` |
| Demo Videosu | `BURAYA 1 DAKIKALIK DEMO VIDEO LINKI EKLENECEK` |
| GitHub Repository | `https://github.com/atacancanturk/masterfinans-ai` |

---

## Kısa Tanıtım

Birçok kullanıcı ay sonunda parasının nereye gittiğini, borç yükünün ne kadar sürdürülebilir olduğunu ve birikim hedeflerine ne kadar yakın olduğunu net şekilde takip edemez.

MasterFinans AI bu problemi çözmek için geliştirilmiştir.

Uygulama kullanıcının finansal verilerini analiz eder, finansal sağlık skorunu hesaplar, harcama kategorilerini görselleştirir, borç ve birikim durumunu yorumlar ve yapay zeka destekli kişisel öneriler üretir.

Amaç, kullanıcının finansal durumunu karmaşık tablolar yerine sade, görsel ve aksiyon alınabilir bilgilerle sunmaktır.

---

## Projenin Temel Değeri

MasterFinans AI yalnızca bir gelir-gider takip uygulaması değildir.

Uygulamanın temel farkı, kullanıcının finansal verisini üç katmanda değerlendirmesidir:

1. **Veri Yönetimi**
   - Gelir, gider, borç ve transaction kayıtları tutulur.
   - Kullanıcı yeni işlem ekleyebilir, silebilir, filtreleyebilir ve verilerini güncelleyebilir.

2. **Finansal Hesaplama Motoru**
   - Finansal sağlık skoru hesaplanır.
   - Borç ödeme oranı analiz edilir.
   - Birikim hedefinin ulaşılabilirliği değerlendirilir.
   - Harcama kategorilerindeki riskli alanlar belirlenir.

3. **Yapay Zeka Destekli Karar Merkezi**
   - Kullanıcının finansal bağlamı Gemini API’ye güvenli backend proxy üzerinden gönderilir.
   - AI çıktıları yapılandırılmış kartlar halinde kullanıcıya sunulur.
   - Soru tipine göre farklı finans ajanları devreye girer.

---

## Ana Özellikler

### Finansal Dashboard

Dashboard ekranı, kullanıcının finansal durumunu hızlı ve görsel şekilde anlaması için tasarlanmıştır.

Öne çıkan bileşenler:

- Toplam gelir kartı
- Toplam gider kartı
- Aylık kalan para / birikim kartı
- Gider-gelir oranı
- Finansal sağlık skoru
- Harcama dağılımı grafiği
- En yüksek harcama kategorisi
- Kategori limit takip alanı
- Mini AI insight kartları
- Borç durumu özeti
- Birikim hedefi özeti

---

### Finansal Sağlık Skoru

Uygulama kullanıcının finansal durumunu 0 ile 100 arasında bir skorla değerlendirir.

Skor hesaplanırken şu metrikler dikkate alınır:

- Aylık gelir
- Aylık gider
- Aylık kalan para
- Tasarruf oranı
- Borç ödeme oranı
- Temel gider yükü
- Birikim hedefi durumu

| Skor Aralığı | Durum | Açıklama |
|---:|---|---|
| 80 - 100 | Sağlıklı | Kullanıcının bütçe dengesi güçlüdür. |
| 60 - 79 | Dengeli | Genel durum yönetilebilir seviyededir. |
| 40 - 59 | Riskli | Harcamalar veya borç yükü dikkat gerektirir. |
| 0 - 39 | Kritik | Finansal baskı yüksektir, aksiyon alınması gerekir. |

Bu skor yatırım tavsiyesi değildir. Kullanıcıya bütçe farkındalığı kazandırmak için hazırlanmış bir analiz çıktısıdır.

---

### AI Analyst & Decision Center

AI Analyst ekranı, uygulamanın yapay zeka destekli karar merkezi olarak çalışır.

Bu bölümde kullanıcı:

- Finansal durumuna göre AI analizi alabilir.
- Gemini destekli asistan ile soru-cevap yapabilir.
- Aylık finansal rapor oluşturabilir.
- Büyük harcama senaryolarını simüle edebilir.
- Riskli finansal alanları daha net görebilir.
- Haftalık aksiyon önerileri alabilir.

AI cevapları düz metin olarak değil, yapılandırılmış kartlar halinde gösterilir.

Örnek AI çıktı alanları:

- Genel özet
- Risk seviyesi
- Önemli bulgular
- Uygulanabilir öneriler
- Haftalık aksiyon planı
- Haftalık görevler
- Dikkat / uyarı notu
- Seçilen finans ajanı bilgisi

---

## Agentic AI Yapısı

MasterFinans AI içinde tek bir genel chatbot mantığı yerine, kullanıcının sorusuna göre çalışan agentic bir yapı kullanılmıştır.

Kullanıcının sorduğu soruya göre sistem uygun finans ajanını seçer ve cevabı bu ajanın odak alanına göre üretir.

### Kullanılan Ajanlar

| Ajan | Görevi |
|---|---|
| Bütçe Analiz Ajanı | Gelir, gider, kalan para, tasarruf oranı ve finansal sağlık skorunu değerlendirir. |
| Borç Danışmanı Ajanı | Toplam borç, aylık borç ödemesi, borç ödeme oranı ve borç riskini analiz eder. |
| Birikim Hedefi Ajanı | Kullanıcının birikim hedefinin ulaşılabilirliğini değerlendirir. |
| Harcama İçgörüsü Ajanı | Riskli kategorileri, yüksek harcamaları ve azaltılabilir giderleri inceler. |
| Aylık Rapor Ajanı | Kullanıcının aylık finansal durumunu rapor formatında özetler. |
| Davranışsal Finans Koçu | Kullanıcıya haftalık küçük görevler ve alışkanlık geliştirme önerileri verir. |

### Örnek Agent Routing

Kullanıcı şu soruyu sorarsa:

```text
Bu ay kredi kartı borcum beni zorlar mı?
```

Sistem bu soruyu borç, kredi ve taksit bağlamında değerlendirerek **Borç Danışmanı Ajanı** üzerinden cevap üretir.

Kullanıcı şu soruyu sorarsa:

```text
Birikim hedefime ne kadar yakınım?
```

Sistem **Birikim Hedefi Ajanı** üzerinden hedef tutar, mevcut birikim, kalan hedef ve gereken aylık birikim miktarını yorumlar.

Bu yapı sayesinde AI cevabı daha odaklı, daha kontrollü ve daha kullanılabilir hale gelir.

---

## Financial Simulator

Uygulamada basit bir finansal senaryo simülatörü bulunur.

Kullanıcı olası bir harcamayı simüle ederek bu harcamanın finansal sağlık skoruna ve aylık kalan parasına etkisini görebilir.

Örnek senaryo:

```text
30.000 TL laptop satın alma
```

Simülatör şu etkileri gösterir:

- Mevcut finansal sağlık skoru
- Simüle edilmiş finansal sağlık skoru
- Skor değişimi
- Simüle kalan para
- Simüle tasarruf oranı

Bu özellik, kullanıcının büyük harcama kararlarını daha bilinçli değerlendirmesine yardımcı olur.

---

## Budget & Data Management

Manage Data ekranı, kullanıcının finansal verilerini yönetmesi için hazırlanmıştır.

Bu ekranda:

- Gelir bilgisi girilebilir.
- Gider bilgisi girilebilir.
- Borç bilgisi girilebilir.
- Yeni transaction eklenebilir.
- Transaction kayıtları silinebilir.
- Transaction kayıtları filtrelenebilir.
- Transaction kayıtları aranabilir.
- Transaction verileri dashboard metriklerine yansıtılır.
- Transaction verileri AI context içine dahil edilir.
- Veriler localStorage üzerinde saklanır.

Bu yapı sayesinde kullanıcı sadece sabit örnek verilerle değil, kendi eklediği işlemlerle de uygulamayı deneyimleyebilir.

---

## Aylık Finansal Rapor

MasterFinans AI, kullanıcının finansal verilerinden aylık bir finansal rapor oluşturabilir.

Rapor içinde şu alanlar yer alır:

- Genel finansal durum özeti
- Gelir ve gider dengesi
- Borç durumu
- Birikim hedefi analizi
- Riskli harcama kategorileri
- Güçlü finansal alanlar
- İyileştirilmesi gereken noktalar
- Gelecek ay için önerilen aksiyonlar

Bu özellik, kullanıcının finansal durumunu tek ekranda anlamasını sağlar.

---

## Güvenli Gemini Backend Proxy

Projede Gemini API doğrudan frontend üzerinden çağrılmaz.

Bunun yerine şu mimari kullanılmıştır:

```text
React Frontend
      ↓
Express Backend Proxy
      ↓
Google Gemini API
```

Bu yapı sayesinde:

- Gemini API key frontend bundle içine girmez.
- API key yalnızca backend `.env` dosyasında tutulur.
- Frontend sadece backend endpointlerine istek atar.
- CORS kontrolü backend tarafında yapılır.
- Rate limit uygulanabilir.
- AI cevapları backend tarafında normalize edilebilir.

Bu yaklaşım, hackathon MVP seviyesinde daha güvenli ve production mimarisine daha yakın bir yapıdır.

---

## Teknik Mimari

Genel veri akışı şu şekildedir:

```text
Kullanıcı Girdisi / Transaction Verisi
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
Structured AI Response
              ↓
AI Analyst Cards / Monthly Report
```

---

## Kullanılan Teknolojiler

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
| Backend Middleware | Helmet, CORS, Rate Limit |
| Validation | Zod |
| Veri Saklama | LocalStorage |
| Dil | JavaScript |
| Versiyon Kontrol | Git / GitHub |

---

## Sayfa Yapısı

| Route | Açıklama |
|---|---|
| `/` | Landing page |
| `/dashboard` | Finansal dashboard |
| `/ai-analyst` | AI asistan, finansal analiz ve aylık rapor alanı |
| `/manage-data` | Gelir, gider, borç ve transaction yönetimi |

---

## Proje Klasör Yapısı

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

## Kurulum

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

---

## Environment Variables

### Frontend `.env`

Proje ana dizininde `.env` dosyası oluşturulabilir:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Canlı ortamda örnek:

```env
VITE_API_BASE_URL=https://your-backend-url.onrender.com/api
```

Bu değer tanımlanmazsa frontend varsayılan olarak local backend adresini kullanır.

---

### Backend `server/.env`

`server` klasörü içinde `.env` dosyası oluşturulmalıdır:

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

## Çalıştırma

Projeyi lokal ortamda çalıştırmak için iki terminal gerekir.

### Terminal 1 — Backend

```bash
cd server
npm run dev
```

Backend varsayılan olarak şu adreste çalışır:

```text
http://localhost:5000
```

Health check endpoint:

```text
http://localhost:5000/health
```

Beklenen örnek cevap:

```json
{
  "status": "ok",
  "service": "MasterFinans AI Backend",
  "version": "1.0.0",
  "environment": "development"
}
```

---

### Terminal 2 — Frontend

```bash
npm run dev
```

Frontend genellikle şu adreste çalışır:

```text
http://localhost:5173
```

Vite port doluysa farklı bir port verebilir. Bu durumda backend CORS ayarında ilgili portun izinli olması gerekir.

---

## Build Alma

Frontend production build almak için:

```bash
npm run build
```

Build çıktısı:

```text
dist/
```

Build önizleme için:

```bash
npm run preview
```

---

## Test Komutları

Projede test komutları için altyapı hazırlanmıştır.

```bash
npm run test
```

veya

```bash
npm run test:run
```

Gelecek geliştirmelerde özellikle finansal hesaplama motoru, skor hesaplama, borç analizi ve transaction hesaplamaları için unit test kapsamı artırılabilir.

---

## Demo Akışı

1. Landing page açılır.
3. Dashboard sayfasına geçilir.
4. Gelir, gider, kalan para ve finansal sağlık skoru gösterilir.
5. Harcama dağılımı grafiği ve kategori limitleri açıklanır.
6. Borç ve birikim hedefi alanları gösterilir.
7. AI Analyst sayfasına geçilir.
8. Financial Simulator ile örnek büyük harcama senaryosu denenir.
9. AI Assistant’a örnek soru sorulur:

```text
Bu ay finansal durumum nasıl?
```

10. AI cevabındaki structured response kartları gösterilir.
11. Seçilen agent bilgisi açıklanır.
12. Monthly Report oluşturulur.
13. Manage Data sayfasına geçilir.
14. Yeni transaction eklenir.
15. Dashboard’a dönülerek metriklerin güncellendiği gösterilir.

---

## Örnek Kullanıcı Soruları

AI Analyst ekranında denenebilecek örnek sorular:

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

Bu sorular farklı ajanların devreye girmesini göstermek için kullanılabilir.

---

## Neden Bu Proje?

MasterFinans AI, finansal takip sürecini yalnızca kayıt tutma seviyesinde bırakmaz.

Kullanıcıya şu soruların cevabını verir:

- Param bu ay nereye gidiyor?
- Borç yüküm riskli mi?
- Birikim hedefim gerçekçi mi?
- Hangi harcamalarımı azaltabilirim?
- Gelecek hafta ne yaparsam finansal durumum iyileşir?
- Büyük bir harcama yaparsam bütçem nasıl etkilenir?

Bu yüzden proje sadece veri gösteren bir dashboard değil; kullanıcıyı aksiyon almaya yönlendiren AI destekli bir karar destek aracıdır.

---

## Yarışma Kriterleriyle Uyum

### Kullanıcı Değeri

Uygulama, bireysel kullanıcıların günlük hayatta karşılaştığı gerçek bir problemi hedefler: kişisel bütçe takibi, borç yönetimi ve birikim planlama.

Kullanıcı, karmaşık finans tabloları yerine sade grafikler, skorlar ve AI destekli önerilerle finansal durumunu anlayabilir.

---

### Teknik Yaklaşım

Projede frontend, backend, state management, grafik bileşenleri, local veri yönetimi, AI API entegrasyonu ve güvenli proxy mimarisi birlikte kullanılmıştır.

AI isteklerinin doğrudan frontend’den yapılmaması, projenin teknik açıdan daha güvenli ve ölçeklenebilir düşünülmesini sağlar.

---

### Performans ve Doğruluk

Finansal skor, borç oranı, kalan para, tasarruf oranı ve kategori analizleri önce kural tabanlı hesaplama motoru ile üretilir.

AI modeli bu hesaplanmış bağlamı yorumlar. Bu sayede AI’ın sayı uydurması azaltılır ve cevaplar kullanıcının mevcut finansal verisine bağlı kalır.

---

### Agentic Yapılar

Uygulamada soru tipine göre farklı finans ajanları kullanılmaktadır.

Bu yapı, tek bir genel chatbot yerine daha odaklı ve görev bazlı AI cevapları üretmeyi amaçlar.

---

### Kullanıcı Dostu Çalışma

Dashboard, grafikler, kartlar, filtreler, transaction yönetimi ve yapılandırılmış AI cevapları sayesinde kullanıcı uygulamayı teknik bilgiye ihtiyaç duymadan kullanabilir.

---

### Yenilikçilik

Proje; finansal sağlık skoru, transaction yönetimi, AI finansal asistan, agent-based prompt routing, monthly report ve financial simulator özelliklerini tek bir kişisel finans deneyiminde birleştirir.

---

## Güvenlik ve Sorumluluk Notu

MasterFinans AI yatırım, hisse senedi, kripto para, altın, döviz veya kesin getiri tavsiyesi vermez.

Uygulama yalnızca:

- Bütçe farkındalığı
- Kişisel finans yönetimi
- Harcama analizi
- Borç ve birikim planlama
- Eğitim ve demo amaçlı finansal içgörü

sağlamak için geliştirilmiştir.

AI çıktıları bilgilendirme amaçlıdır. Kullanıcılar finansal kararlarını yalnızca bu çıktılara dayanarak vermemelidir.

---

## Bilinen Sınırlamalar

Bu proje hackathon MVP kapsamında geliştirilmiştir.

Mevcut sınırlamalar:

- Kullanıcı authentication sistemi henüz yoktur.
- Veriler şimdilik localStorage üzerinde saklanır.
- Gerçek banka entegrasyonu yoktur.
- Transaction verileri gerçek finans kurumlarından otomatik çekilmez.
- Financial simulator basit senaryo etkisi hesaplar.
- AI cevapları bilgilendirme amaçlıdır, kesin finansal danışmanlık değildir.
- Database entegrasyonu henüz yapılmamıştır.
- PDF rapor export özelliği gelecek geliştirme olarak planlanmıştır.

Bu sınırlamalar bilinçli MVP kararlarıdır. Öncelik, kısa sürede çalışan ve kullanıcı değerini gösterebilen bir ürün ortaya çıkarmaktır.

---

## Gelecek Geliştirmeler

Proje ilerleyen aşamalarda şu özelliklerle geliştirilebilir:

- Kullanıcı hesabı ve authentication
- Database entegrasyonu
- Kullanıcı bazlı veri saklama
- PDF finansal rapor export
- Daha gelişmiş transaction filtreleri
- Tarih aralığına göre finansal analiz
- Budget limit customization
- Abonelik ve tekrar eden gider tespiti
- Gelişmiş anomaly detection
- Gerçek banka API entegrasyonu
- Daha kapsamlı unit testler
- Kullanıcıya özel finansal hedef önerileri
- Mobil uyumlu deneyimin güçlendirilmesi
- Çoklu dil desteği
- Deployment pipeline iyileştirmeleri

---

## Solo Development Role Breakdown

Bu proje bireysel olarak geliştirilmiştir. Takım içi roller tek kişi tarafından ayrıştırılarak yürütülmüştür.

| Rol | Yapılan İş |
|---|---|
| Product Owner | Problem tanımı, kullanıcı akışı ve demo senaryosu oluşturuldu. |
| Frontend Developer | React arayüzü, sayfa yapısı, dashboard, grafikler ve veri yönetimi geliştirildi. |
| Backend Developer | Express backend, Gemini proxy, CORS, rate limit ve health endpoint hazırlandı. |
| AI Engineer | Agent prompt yapısı, Gemini entegrasyonu ve structured AI response mantığı kuruldu. |
| QA / Tester | Manuel testler, demo akışı, veri senaryoları ve deploy kontrolleri yapıldı. |

Bu yaklaşım sayesinde proje sadece arayüz seviyesinde kalmamış; ürün, teknik mimari, AI entegrasyonu ve demo deneyimi birlikte düşünülmüştür.

---

## Deployment Notları

Önerilen canlı ortam yapısı:

```text
Frontend: Vercel / Netlify
Backend: Render / Railway
AI Provider: Google Gemini API
```

Production ortamında dikkat edilmesi gerekenler:

- `GEMINI_API_KEY` sadece backend ortam değişkenlerinde tutulmalıdır.
- Frontend tarafında sadece `VITE_API_BASE_URL` kullanılmalıdır.
- Backend `CLIENT_ORIGIN` değeri canlı frontend URL’i ile aynı olmalıdır.
- `/health` endpoint canlı ortamda test edilmelidir.
- AI istekleri canlı ortamda CORS hatası vermeden çalışmalıdır.

---

## Örnek Production Environment

### Frontend

```env
VITE_API_BASE_URL=https://your-backend-url.onrender.com/api
```

### Backend

```env
GEMINI_API_KEY=your_gemini_api_key_here
CLIENT_ORIGIN=https://your-frontend-url.vercel.app
NODE_ENV=production
PORT=5000
```

---

## Sonuç

MasterFinans AI, kişisel finans yönetimini daha anlaşılır, görsel ve aksiyon alınabilir hale getirmek için geliştirilmiş bir yapay zeka destekli finans asistanıdır.

Proje; finansal hesaplama motoru, dashboard, transaction yönetimi, Gemini backend proxy, agentic AI yapısı ve aylık raporlama özelliklerini tek bir MVP içinde birleştirir.

Temel hedef, kullanıcının finansal durumunu sadece görmekle kalmayıp, ne yapması gerektiğini de daha net anlamasını sağlamaktır.
