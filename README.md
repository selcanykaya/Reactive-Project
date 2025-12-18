# POWERFULL Sport Center - React Version

Modern Sport Center web sitesinin React kütüphanesi ile geliştirilmiş versiyonu.

## 🎯 Proje Özellikleri

- ✅ React 18.2.0 ile geliştirildi
- ✅ Component-based mimari
- ✅ Hooks kullanımı (useState, useEffect, useRef)
- ✅ Tam responsive tasarım (576px, 768px, desktop)
- ✅ Her section ayrı component
- ✅ Her section en az 3 alt component içeriyor
- ✅ Tüm işlevsellik korundu (BMI calculator, smooth scroll, animations, vb.)

## 📁 Proje Yapısı

```
SportCenter-React/
├── public/
│   ├── index.html
│   └── images/              # Tüm görseller
├── src/
│   ├── components/
│   │   ├── Navbar/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Logo.jsx
│   │   │   ├── NavMenu.jsx
│   │   │   ├── JoinButton.jsx
│   │   │   └── Hamburger.jsx
│   │   ├── Hero/
│   │   │   ├── Hero.jsx
│   │   │   ├── HeroContent.jsx
│   │   │   ├── HeroButtons.jsx
│   │   │   └── HeroArrows.jsx
│   │   ├── Stats/
│   │   │   ├── Stats.jsx
│   │   │   ├── StatsGrid.jsx
│   │   │   └── StatCard.jsx
│   │   ├── Classes/
│   │   │   ├── Classes.jsx
│   │   │   ├── ClassButtons.jsx
│   │   │   ├── ClassContent.jsx
│   │   │   └── ClassItem.jsx
│   │   ├── BMI/
│   │   │   ├── BMI.jsx
│   │   │   ├── BMIInfo.jsx
│   │   │   ├── BMIInputs.jsx
│   │   │   └── BMIImage.jsx
│   │   ├── Trainers/
│   │   │   ├── Trainers.jsx
│   │   │   ├── TrainersGrid.jsx
│   │   │   ├── TrainerCard.jsx
│   │   │   └── TrainerOverlay.jsx
│   │   ├── Purchase/
│   │   │   ├── Purchase.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   ├── ProductImage.jsx
│   │   │   └── CartButton.jsx
│   │   ├── Reviews/
│   │   │   ├── Reviews.jsx
│   │   │   ├── ReviewCard.jsx
│   │   │   ├── ReviewHeader.jsx
│   │   │   └── ReviewContent.jsx
│   │   ├── Contact/
│   │   │   ├── Contact.jsx
│   │   │   ├── ContactInfo.jsx
│   │   │   ├── ContactForm.jsx
│   │   │   └── ContactMap.jsx
│   │   ├── Footer/
│   │   │   ├── Footer.jsx
│   │   │   ├── FooterBrand.jsx
│   │   │   ├── FooterLinks.jsx
│   │   │   └── FooterColumn.jsx
│   │   └── CartNotification.jsx
│   ├── App.js
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## 🚀 Kurulum

### 1. Bağımlılıkları Yükleyin

```bash
cd SportCenter-React
npm install
```

### 2. Görselleri Kopyalayın

Orijinal projedeki `images` klasörünü `public/` dizinine kopyalayın:

```bash
# Windows
xcopy ..\SportCenter\images public\images /E /I /Y

# Mac/Linux
cp -r ../SportCenter/images public/
```

### 3. Projeyi Çalıştırın

```bash
npm start
```

Tarayıcınızda otomatik olarak `http://localhost:3000` açılacaktır.

## 🏗️ Component Mimarisi

### Her Section'ın Alt Componentleri

#### 1. Navbar (4 component)
- **Navbar.jsx**: Ana navbar container, scroll & active state yönetimi
- **Logo.jsx**: Logo ve home link
- **NavMenu.jsx**: Navigasyon menü linkleri
- **JoinButton.jsx**: "JOIN US" butonu
- **Hamburger.jsx**: Mobil menü toggle

#### 2. Hero (3 component)
- **Hero.jsx**: Arkaplan slider ve state yönetimi
- **HeroContent.jsx**: Başlık ve açıklama
- **HeroButtons.jsx**: "Sign Up" ve "Details" butonları
- **HeroArrows.jsx**: Slider ok butonları

#### 3. Stats (3 component)
- **Stats.jsx**: Intersection Observer ve animasyon tetikleme
- **StatsGrid.jsx**: Grid layout container
- **StatCard.jsx**: Animasyonlu sayaç kartları

#### 4. Classes (3 component)
- **Classes.jsx**: Aktif sınıf state yönetimi
- **ClassButtons.jsx**: 4 program butonu (Yoga, Group, Solo, Stretching)
- **ClassContent.jsx**: İçerik container
- **ClassItem.jsx**: Program detayları ve görseli

#### 5. BMI Calculator (3 component)
- **BMI.jsx**: Hesaplama mantığı ve state yönetimi
- **BMIInfo.jsx**: Başlık ve açıklamalar
- **BMIInputs.jsx**: Boy ve kilo input alanları
- **BMIImage.jsx**: BMI chart görseli ve ok

#### 6. Trainers (3 component)
- **Trainers.jsx**: Antrenör verileri
- **TrainersGrid.jsx**: Grid layout
- **TrainerCard.jsx**: Kart ve hover efektleri
- **TrainerOverlay.jsx**: İsim ve rol bilgisi overlay

#### 7. Purchase (3 component)
- **Purchase.jsx**: Ürün verileri ve sepet handler
- **ProductCard.jsx**: Ürün kartı container
- **ProductImage.jsx**: Ürün görseli
- **CartButton.jsx**: "Add to Cart" butonu

#### 8. Reviews (3 component)
- **Reviews.jsx**: Yorum verileri
- **ReviewCard.jsx**: Yorum kartı container
- **ReviewHeader.jsx**: Avatar, isim, rol
- **ReviewContent.jsx**: Yorum metni ve wrapper

#### 9. Contact (3 component)
- **Contact.jsx**: Section container
- **ContactInfo.jsx**: Telefon ve email bilgileri
- **ContactForm.jsx**: İletişim formu
- **ContactMap.jsx**: Google Maps iframe

#### 10. Footer (3 component)
- **Footer.jsx**: Footer container
- **FooterBrand.jsx**: Logo ve açıklama
- **FooterLinks.jsx**: Link bölümleri container
- **FooterColumn.jsx**: Tekil link kolonu

## 🔧 Önemli Özellikler

### State Management
- `useState` - Tüm interaktif elementler için
- `useEffect` - Side effects, timers, listeners için
- `useRef` - DOM referansları için

### Fonksiyonellik
- ✅ **Smooth Scrolling**: Navbar linklerinde
- ✅ **Active Section Detection**: Scroll'da aktif bölüm vurgulama
- ✅ **Navbar Background Change**: Scroll > 50px'de arka plan değişimi
- ✅ **Hero Slider**: 5 saniyede otomatik geçiş + manuel ok kontrolü
- ✅ **Stats Counter Animation**: Intersection Observer ile sayaç animasyonu
- ✅ **Classes Tab Switching**: Butonlarla dinamik içerik değişimi
- ✅ **BMI Calculator**: Gerçek zamanlı hesaplama + ok pozisyonu
- ✅ **Cart Notification**: 3 saniye sonra otomatik kapanan bildirim
- ✅ **Trainer Hover Effects**: CSS hover efektleri korundu
- ✅ **Mobile Menu**: Hamburger menü toggle
- ✅ **Form Handling**: Contact formunda state yönetimi

## 📱 Responsive Breakpoints

- **Mobile**: 576px ve altı
- **Tablet**: 768px - 576px arası
- **Desktop**: 768px ve üzeri

## 🎨 CSS

Orijinal `style.css` dosyası `index.css` olarak kopyalandı. Tüm stil kuralları korundu.

## 🔄 Vanilla JS'den React'a Dönüşüm

### Değişiklikler:
- ❌ `querySelector` → ✅ `useRef` veya direct JSX
- ❌ `addEventListener` → ✅ `onClick`, `onChange` props
- ❌ `classList.add/remove` → ✅ Template literals ile className
- ❌ `innerHTML` → ✅ JSX render
- ❌ Global variables → ✅ `useState` hooks
- ❌ `setInterval` in global scope → ✅ `useEffect` içinde

## 📦 Build

Production build oluşturmak için:

```bash
npm run build
```

Build dosyaları `build/` klasöründe oluşacaktır.

## 🧪 Test

```bash
npm test
```

## 📄 Lisans

Bu proje eğitim amaçlı geliştirilmiştir.

## 👨‍💻 Geliştirici Notları

- Her component tek sorumluluklu (Single Responsibility Principle)
- Props drilling minimize edildi
- Reusable componentler (StatCard, ProductCard, vb.)
- Clean code prensipleri uygulandı
- Anlamlı isimlendirme kullanıldı

---

**Versiyon**: 2.0.0 (React)
**Orijinal Versiyon**: 1.0.0 (Vanilla JS)
**Son Güncelleme**: 2025
**Durum**: ✅ Production Ready
