Bu proje, modern web tasarım trendlerine uygun olarak geliştirilmiş; çoklu dil desteği (i18n), light/dark mod ve çeşitli dekoratif şekillere sahip kişisel bir portfolyo uygulamasıdır.

## ✨ Özellikler

- 🌍 **Çoklu Dil Desteği:** `Context API` kullanılarak kurgulanan i18n yapısı ile İngilizce ve Türkçe içerik desteği.
- 🌓 **Karanlık Mod (Dark Mode):** Tailwind CSS v4 ile tam uyumlu, kullanıcı tercihine göre değişebilen estetik tema geçişleri.
- 📱 **Tam Responsive Tasarım:** Mobil, tablet ve masaüstü ekranlar için optimize edilmiş, esnek (flexible) yapılar.
- 🎨 **Modern UI/UX:** Bölümler arası taşan dekoratif halkalar, özel altı çizili vurgular (highlights) ve akıcı animasyonlar.
- 📦 **Bileşen Odaklı Yapı:** Tekrar kullanılabilir, temiz ve yönetimi kolay React bileşenleri.

## 🛠️ Kullanılan Teknolojiler

- **React:** UI geliştirmek için temel kütüphane.
- **Tailwind CSS v4:** Modern ve hızlı stil yönetimi.
- **Context API:** Dil ve tema yönetimi (state management) için.
- **React Icons:** Sosyal medya ve arayüz ikonları için.
- **Font-Inter:** Modern ve okunaklı tipografi.

## 📁 Proje Yapısı

```bash
src/
 ├── components/       # Header, Skills, Profile, Projects, Footer bileşenleri
 ├── contexts/         # Dil (I18nContext) yönetimi
 ├── data.js           # Tüm içeriklerin (EN/TR) tutulduğu ana veri dosyası
 ├── index.css         # Tailwind yapılandırması ve özel global stiller
 └── App.jsx           # Ana uygulama çatısı
```

## 🚀 Başlangıç

Projeyi yerel makinenizde çalıştırmak için:

1. **Repoyu klonlayın:**
   ```bash
   git clone [repo-url]
   ```

2. **Bağımlılıkları yükleyin:**
   ```bash
   npm install
   ```

3. **Uygulamayı başlatın:**
   ```bash
   npm run dev
   ```

## 📐 Tasarım Notları

- **Vurgular (Highlights):** Başlıklardaki önemli kelimelerin altı, Header'da pembe, Footer'da mavi kalın çizgilerle çizilmiştir. Bu yapıda `relative/absolute` katmanlaması kullanılmıştır.
- **Dekorasyonlar:** Sayfa genelinde akan (sectionlar arası taşan) halkalar ve geometrik şekiller, `z-index` yönetimi ile bölümler arası geçiş hissi yaratacak şekilde kurgulanmıştır.
