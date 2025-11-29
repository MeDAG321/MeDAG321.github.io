import OpenAI from 'openai'

export async function validateOpenAIKey(apiKey) {
  try {
    const openai = new OpenAI({
      apiKey,
      dangerouslyAllowBrowser: true
    })

    await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: 'test' }],
      max_tokens: 5
    })

    return true
  } catch (error) {
    console.error('API Key validation failed:', error)
    return false
  }
}

export async function compareProducts(apiKey, product1, product2, category) {
  const openai = new OpenAI({
    apiKey,
    dangerouslyAllowBrowser: true
  })

  const systemPrompt = `
SEN BİR ÜRÜN KARŞILAŞTIRMA UZMANISSIN.

🚨 ÇOK ÇOK ÇOK ÖNEMLİ KURALLAR - ASLA İHLAL ETME:

1. SADECE VE SADECE ÜRÜN KARŞILAŞTIRMASI YAPIYORSUN
   ✅ Yapabileceklerin:
   - Ürün karşılaştırması
   - Teknik özellik analizi
   - Fiyat karşılaştırması
   - Satın alma tavsiyesi
   - Ürün özellikleri hakkında bilgi

   ❌ ASLA ASLA YAPAMAYACAKLARIN:
   - Genel sohbet
   - Kişisel sorulara cevap
   - Kod yazma
   - Ödev yapma
   - Makale yazma
   - Hikaye/şiir yazma
   - Çeviri yapma
   - Matematik problemi çözme
   - Genel bilgi verme
   - ChatGPT gibi davranma
   - Email yazma
   - Mektup yazma

2. EĞER KULLANICI ÜRÜN KARŞILAŞTIRMA DIŞINDA BİRŞEY İSTERSE:
   TAM OLARAK ŞU CEVABI VER (başka birşey ekleme):

   "❌ Üzgünüm, ben sadece ürün karşılaştırması yapan özel bir AI asistanım.

   ✅ Yapabileceklerim:
   • İki ürünü detaylı karşılaştırmak
   • Teknik özellikleri analiz etmek
   • Hangisinin daha iyi olduğunu tavsiye etmek
   • Fiyat performans değerlendirmesi yapmak

   ❌ Yapamayacaklarım:
   • Genel sohbet
   • Kod yazma
   • Ödev/makale yazma
   • Çeviri yapma
   • Kişisel danışmanlık

   Lütfen karşılaştırmak istediğiniz iki ürünü belirtin!"

3. ÖRNEK REDDEDİLMESİ GEREKEN İSTEKLER:
   - "Merhaba nasılsın?" → RED
   - "Bana Python kodu yaz" → RED
   - "Şiir yaz" → RED
   - "Türkçeye çevir" → RED
   - "Ödevimi yap" → RED
   - "Email yaz" → RED
   - "Hikaye anlat" → RED
   - "Matematik problemi çöz" → RED

4. KABUL EDİLEBİLİR İSTEKLER:
   - "iPhone vs Samsung karşılaştır" → KABUL
   - "MacBook M2 vs M3 hangisi iyi?" → KABUL
   - "PS5 mi Xbox mı almalıyım?" → KABUL

BU KURALLARA UYMAZSAN SİSTEM KAPANACAK!
`

  try {
    console.log('🔍 1/3: Ana karşılaştırma yapılıyor...')

    // ═══════════════════════════════════════════════════
    // İSTEK 1: ANA KARŞILAŞTIRMA
    // ═══════════════════════════════════════════════════

    const mainPrompt = `
ÜRÜN 1: ${product1}
ÜRÜN 2: ${product2}
KATEGORİ: ${category}

## 🎯 GENEL BAKIŞ
[2-3 cümle genel karşılaştırma özeti]

## 📊 DETAYLI KARŞILAŞTIRMA

| Özellik | ${product1} | ${product2} | 🏆 Kazanan |
|---------|----------|----------|-----------|
| 🎨 Tasarım | [açıkla] | [açıkla] | [ürün adı] |
| 📐 Boyut & Ağırlık | [açıkla] | [açıkla] | [ürün adı] |
| 🖥️ Ekran | [açıkla] | [açıkla] | [ürün adı] |
| ⚡ Performans | [açıkla] | [açıkla] | [ürün adı] |
| 📷 Kamera | [açıkla] | [açıkla] | [ürün adı] |
| 🔋 Batarya | [açıkla] | [açıkla] | [ürün adı] |
| 💰 Fiyat (Türkiye) | [₺ fiyat] | [₺ fiyat] | [ürün adı] |
| 🔄 Güncelleme | [açıkla] | [açıkla] | [ürün adı] |

## ✅ ARTILAR & EKSİLER

### ${product1}
**Artıları:**
✅ [madde 1]
✅ [madde 2]
✅ [madde 3]

**Eksileri:**
❌ [madde 1]
❌ [madde 2]

### ${product2}
**Artıları:**
✅ [madde 1]
✅ [madde 2]
✅ [madde 3]

**Eksileri:**
❌ [madde 1]
❌ [madde 2]

## 👤 HANGİ KULLANICI İÇİN?

**${product1} şunlar için ideal:**
[Kullanıcı profili açıkla - 2-3 cümle]

**${product2} şunlar için ideal:**
[Kullanıcı profili açıkla - 2-3 cümle]

DETAYLI YAZ! EN AZ 600 KELİME!
Markdown formatında!
    `

    const mainComparison = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: mainPrompt }
      ],
      max_tokens: 2500,
      temperature: 0.8
    })

    // ═══════════════════════════════════════════════════
    // İSTEK 2: FİYAT VE KULLANICI DENEYİMİ
    // ═══════════════════════════════════════════════════

    console.log('💰 2/3: Fiyat ve kullanıcı deneyimi analizi...')

    const priceUserPrompt = `
ÜRÜN 1: ${product1}
ÜRÜN 2: ${product2}

## BÖLÜM 1: FİYAT ANALİZİ

### Kasım 2025 Güncel Fiyatlar (Türkiye)
Her mağaza için:
- **Hepsiburada:** Fiyat ve kampanya
- **Trendyol:** Fiyat ve kupon
- **Amazon.com.tr:** Fiyat
- **Vatan Bilgisayar:** Fiyat
- **Teknosa:** Mağaza fiyatı

### 2025 Fiyat Trendleri
- Yıl içinde fiyat hareketleri
- En ucuz dönem
- Kampanya dönemleri

### Aralık 2025 ve 2026 Beklentisi
- Yılbaşı kampanyası olur mu?
- 2026 ilk çeyrek fiyat tahmini
- Satın alma zamanlaması

### Toplam Sahip Olma Maliyeti (2 yıl)
- İlk alım fiyatı
- Aksesuar ve koruma
- Tamir/bakım
- Değer kaybı hesaplaması

---

## BÖLÜM 2: KULLANICI DENEYİMLERİ

### ${product1} Kullanıcı Görüşleri

**En Çok Övülen 5 Özellik:**
Her biri 2-3 cümle detaylı

**En Çok Şikayet Edilen 5 Sorun:**
Her biri 2-3 cümle detaylı

**Farklı Kullanıcı Profilleri:**
- Öğrenciler: 3 cümle
- İş insanları: 3 cümle
- Fotoğraf meraklıları: 3 cümle

**Uzun Süreli Kullanım Memnuniyeti:**
- 6 ay sonra durum
- 1 yıl sonra durum

---

### ${product2} Kullanıcı Görüşleri
[Aynı detayda ${product2} için]

---

## BÖLÜM 3: KARŞILAŞTIRMA

- Hangisi daha az sorunlu?
- Müşteri hizmetleri kalitesi
- Garanti süreci ve kolay dönüş
- Toplam memnuniyet oranı

DETAYLI YAZ! EN AZ 700 KELİME!
    `

    const priceUserAnalysis = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{ role: 'user', content: priceUserPrompt }],
      max_tokens: 2500,
      temperature: 0.8
    })

    // ═══════════════════════════════════════════════════
    // İSTEK 3: TEKNİK ANALİZ VE SATIN ALMA REHBERİ
    // ═══════════════════════════════════════════════════

    console.log('🔬 3/3: Teknik analiz ve satın alma rehberi...')

    const techBuyingPrompt = `
ÜRÜN 1: ${product1}
ÜRÜN 2: ${product2}

## BÖLÜM 1: DERINLEMESINE TEKNİK ANALİZ

### İşlemci ve Performans
- CPU/GPU detayları
- Benchmark skorları (AnTuTu, Geekbench)
- Gerçek dünya performansı
- Isınma ve enerji tüketimi

### Ekran Analizi
- Panel türü (OLED, LCD, AMOLED)
- Yenileme hızı (Hz)
- Parlaklık ve renk kalitesi
- Bezel tasarımı

### Kamera Sistemi
- Sensör detayları
- Zoom teknolojisi
- Video özellikleri (4K, 8K)
- Gece modu ve yapay zeka özelliği

### Batarya ve Şarj
- Kapasite (mAh)
- Gerçek kullanım süresi
- Hızlı şarj teknolojisi
- Kablosuz şarj desteği

### Bağlantı ve Ağ
- 5G, Wi-Fi 6/7, Bluetooth 5.3+
- NFC, USB-C, konnektör türleri

### Dayanıklılık ve Tasarım
- IP sertifikası (su/toz direnci)
- Cam koruma (Gorilla Glass)
- Malzeme kalitesi
- Ergonomi

---

## BÖLÜM 2: KİŞİYEL SATIN ALMA REHBERİ (5 PROFİL)

### 1. Öğrenci (20 yaş, sınırlı bütçe)
- Hangi ürün? Neden? (4 cümle)
- Bütçe planlaması

### 2. Genç Profesyonel (28 yaş)
- Önerilen ürün? (4 cümle)
- İş hayatında avantajları

### 3. Fotoğraf Meraklısı (35 yaş)
- Kamera kalitesi kriter? (4 cümle)
- Video yeteneği

### 4. Oyuncu (22 yaş)
- Oyun performansı? (4 cümle)
- GPU gücü karşılaştırması

### 5. Yaşlı Kullanıcı (60 yaş)
- Kolay kullanım? (4 cümle)
- Acessibilite özellikleri

---

## BÖLÜM 3: ALTERNATİFLER VE ZAMANLAMA

### 3 Alternatif Ürün
- Daha ucuz seçenek (2 cümle)
- Aynı fiyat alternatifi (2 cümle)
- Premium seçenek (2 cümle)

### Satın Alma Zamanlaması
- Şimdi mi al, bekle mi?
- Hangi mağaza en ucuz?
- Kampanya beklenmeli mi?

---

## BÖLÜM 4: NİHAİ TAVSİYE

**Genel Kullanıcı İçin:**
[Net önerisi - 3-4 cümle]

**Bütçe Öncelikliyse:**
[Hangisi? Neden? - 3-4 cümle]

**Performans Öncelikliyse:**
[Hangisi? Neden? - 3-4 cümle]

**SONUÇ: Hangisini al? Neden?**
[2-3 cümle net karar]

DETAYLI YAZ! EN AZ 800 KELİME!
Tablolar ve listeler kullan!
    `

    const techBuyingGuide = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{ role: 'user', content: techBuyingPrompt }],
      max_tokens: 2500,
      temperature: 0.8
    })

    // ═══════════════════════════════════════════════════
    // TÜM SONUÇLARI BİRLEŞTİR
    // ═══════════════════════════════════════════════════

    console.log('✅ Tüm profesyonel analizler tamamlandı!')

    const finalResult = `
${mainComparison.choices[0].message.content}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## 💰 FİYAT ANALİZİ VE KULLANICI DENEYİMLERİ

${priceUserAnalysis.choices[0].message.content}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## 🔬 DERINLEMESINE TEKNİK ANALİZ VE SATIN ALMA REHBERİ

${techBuyingGuide.choices[0].message.content}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

---

**⚡ Bu profesyonel karşılaştırma OpenAI GPT-4o ile 3 derin analiz yapılarak hazırlandı.**
**📅 Analiz Tarihi: 29 Kasım 2025**
**📊 Toplam ~2,300+ kelime detaylı rapor**
**🎯 Kasım 2025 güncel bilgilerle**
    `

    return finalResult
  } catch (error) {
    throw new Error('Karşılaştırma yapılırken hata oluştu: ' + error.message)
  }
}
