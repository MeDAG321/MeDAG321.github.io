# 🚀 ProductCompare AI - Başlangıç Rehberi

## ✅ Tamamlanan İşler

✅ Tüm dosyalar otomatik oluşturuldu
✅ npm install tamamlandı
✅ Vite dev server test edildi

## 📦 Proje Yapısı

```
product-compare-ai/
├── src/
│   ├── components/         # 8 React bileşeni
│   │   ├── Header.jsx
│   │   ├── ApiKeyModal.jsx
│   │   ├── CompareForm.jsx
│   │   ├── LoadingScreen.jsx
│   │   ├── ResultDisplay.jsx
│   │   ├── SettingsModal.jsx
│   │   ├── AffiliateLinks.jsx
│   │   └── PopularComparisons.jsx
│   ├── hooks/             # 3 custom hook
│   │   ├── useApiKey.js
│   │   ├── useComparison.js
│   │   └── useLocalStorage.js
│   ├── utils/             # Yardımcı fonksiyonlar
│   │   ├── openai.js
│   │   ├── encryption.js
│   │   └── constants.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── index.html
```

## 🎯 Özellikler

✅ **OpenAI API Entegrasyonu** - gpt-3.5-turbo ile akıllı karşılaştırma
✅ **API Key Güvenliği** - Şifreli saklama
✅ **Modern UI** - Tailwind CSS + Framer Motion
✅ **Glass Morphism** - Modern tasarım efektleri
✅ **Responsive** - Mobil uyumlu
✅ **Popüler Karşılaştırmalar** - Önceden tanımlı örnek sorgulamalar
✅ **Alışveriş Linkleri** - Hepsiburada, Trendyol, Amazon entegrasyonu
✅ **Kullanım İstatistikleri** - Karşılaştırma sayılarını takip et
✅ **Dinamik Kategoriler** - 9 farklı kategori

## 🔧 Komutlar

### Geliştirme Sunucusunu Başlat
```bash
npm run dev
```
Tarayıcı otomatik açılacak: http://localhost:3000

### Production Build
```bash
npm run build
```
Çıktı `dist/` klasöründe olacak

### Preview Build
```bash
npm run preview
```

## 📋 Kullanım

### 1. API Key Ekle
- OpenAI Platform'dan API Key al
- https://platform.openai.com/api-keys
- Uygulamaya "sk-..." ile başlayan key'i yapıştır

### 2. Ürün Karşılaştır
- 2 ürün ismi gir
- Kategori seç
- "Karşılaştırmaya Başla" tıkla
- AI tarafından detaylı analiz al

### 3. Sonuçları Kullan
- Kopyala: Sonucu panoya kopyala
- Paylaş: Sosyal ağlarda paylaş
- Favorilere Ekle: Beğendiklerini kaydet
- Yeni Karşılaştırma: Baştan başla

## 🔐 Güvenlik

- API key'ler cihazda şifreli saklanır
- Hiçbir veri sunucuya gönderilmez
- Sadece ürün karşılaştırması yapılır
- localStorage ile yerel depolama

## 📚 Teknolojiler

- **React 18.3** - UI kütüphanesi
- **Vite 5** - Build tool
- **Tailwind CSS 3.4** - Styling
- **Framer Motion 11** - Animasyonlar
- **OpenAI 4.20** - API
- **Lucide React** - İkonlar
- **React Hot Toast** - Bildirimler
- **React Markdown** - Markdown render

## ⚙️ Ayarlar

### Ayarlar Panelinde Görebileceğiniz:
- ✅ API Key Status (Maskelenmiş)
- 📊 Kullanım İstatistikleri
  - Bugün yapılan karşılaştırma sayısı
  - Bu ay yapılan karşılaştırma sayısı
  - Toplam karşılaştırma sayısı
- 🗑️ Tehlikeli Bölge (Tüm veri silme)

## 🐛 Hata Çözümü

### "Invalid API Key" hatası
- API key'in "sk-" ile başlıyor mu kontrol et
- Boşluk yok mu kontrol et
- Key'in geçerli mi kontrol et: https://platform.openai.com/api-keys

### Karşılaştırma yavaş gidiyor
- OpenAI API'nin yanıt süresi değişken olabilir
- İnternet bağlantısını kontrol et
- API key'in quota'sı bitti mi kontrol et

### Responsive sorunları
- Tarayıcı cache'ini temizle
- F5 ile sayfayı yenile
- Farklı tarayıcı dene

## 📝 Notlar

1. **Ücretsiz Kredi**: OpenAI yeni hesaplar için $5 ücretsiz kredi veriyor
2. **Kullanım Bedeli**: Her karşılaştırma API kullanım ücretine tabidir
3. **Rate Limit**: OpenAI'nin rate limit'lerine dikkat et
4. **Kategori Seçimi**: Daha spesifik kategoriler daha iyi sonuç verir

## 🎨 Kustomizasyon

### Kategoriler Eklemek (src/components/CompareForm.jsx)
```javascript
const CATEGORIES = [
  { value: 'yeni', label: '🆕 Yeni Kategori', emoji: '🆕' },
  // ... diğer kategoriler
]
```

### Popüler Karşılaştırmalar (src/components/PopularComparisons.jsx)
```javascript
const POPULAR = [
  { product1: 'Ürün1', product2: 'Ürün2', category: 'kategori' },
  // ... diğer karşılaştırmalar
]
```

### Alışveriş Siteleri (src/components/AffiliateLinks.jsx)
```javascript
const stores = [
  { name: 'Site Adı', logo: '🏪', color: 'from-color to-color' },
  // ... diğer siteler
]
```

## 📞 Destek

Herhangi bir sorun yaşarsanız:
1. Tarayıcı konsolunu kontrol et (F12)
2. Network tab'ında API çağrılarını kontrol et
3. .gitignore'un güncellemeniz için hazırlandığını kontrol et

## 🎉 Başarıyla Kuruldu!

Artık aşağıdaki komutu çalıştırabilirsiniz:

```bash
npm run dev
```

Uygulamanız http://localhost:3000'de açılacak!

Yapay zeka ile harika ürün karşılaştırmaları yapın! 🚀
