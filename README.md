# BütçeMotoru (BudgetEngine) 🚀

**BütçeMotoru**, bireysel kullanıcıların finansal sağlıklarını takip etmelerini, bütçe planlaması yapmalarını ve potansiyel riskleri önceden görmelerini sağlayan modern bir kişisel finans uygulamasıdır.

![BütçeMotoru Dashboard](https://via.placeholder.com/800x400?text=ButceMotoru+Dashboard+Preview)

## 🌟 Öne Çıkan Özellikler

*   **Detaylı Gelir & Gider Takibi**:
    *   Sabit (Kira, Faturalar) ve Değişken (Gıda, Eğlence) gider ayrımı.
    *   Yıllık ve Aylık bazda gelir/gider analizi.
*   **Akıllı Finansal Metrikler**:
    *   **Tasarruf Oranı**: Gelirinizin ne kadarını biriktirdiğinizi anlık görün.
    *   **Borç / Gelir Oranı**: Borç yükünüzün sürdürülebilirliğini takip edin.
    *   **Acil Durum Fonu**: Mevcut birikiminizin sizi kaç ay idare edeceğini hesaplar.
*   **Risk Uyarı Sistemi ⚠️**:
    *   Düşük tasarruf oranı, yüksek harcama veya varlık konsantrasyonu gibi riskli durumlarda otomatik uyarılar.
*   **Görsel Analizler**:
    *   **Gelir vs Gider**: Yatay karşılaştırma grafiği.
    *   **Harcama Dağılımı**: Kategorilere göre gider pastası.
    *   **Gelecek Projeksiyonu**: 10 yıllık tahmini birikim grafiği.
*   **Kullanıcı Dostu Arayüz**:
    *   Tamamen Türkçe arayüz.
    *   Otomatik binlik ayracı ve para birimi formatlaması.
    *   Karanlık/Aydınlık mod desteği (Sistem temasına duyarlı).

## 🛠️ Teknolojiler

Bu proje, modern web teknolojileri kullanılarak geliştirilmiştir:

*   **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
*   **Dil**: [TypeScript](https://www.typescriptlang.org/)
*   **Stil**: [Tailwind CSS v4](https://tailwindcss.com/)
*   **UI Kütüphanesi**: React 19

## 🚀 Kurulum ve Çalıştırma

Projeyi yerel ortamınızda çalıştırmak için aşağıdaki adımları izleyin:

### Gereksinimler
*   Node.js (v18 veya üzeri)
*   npm veya yarn

### Adımlar

1.  **Projeyi Klonlayın:**
    ```bash
    git clone https://github.com/kullaniciadi/budget-engine.git
    cd budget-engine
    ```

2.  **Bağımlılıkları Yükleyin:**
    ```bash
    npm install
    # veya
    yarn install
    ```

3.  **Geliştirme Sunucusunu Başlatın:**
    ```bash
    npm run dev
    # veya
    yarn dev
    ```

4.  **Tarayıcıda Açın:**
    Tarayıcınızda [http://localhost:3000](http://localhost:3000) adresine gidin.

## 📂 Proje Yapısı

```
src/
├── components/      # UI bileşenleri (Grafikler, Giriş Alanları, Kartlar)
├── types/           # TypeScript tip tanımları
├── utils/           # Hesaplama mantığı ve yardımcı fonksiyonlar
└── app/             # Next.js sayfa yapısı
```

## 🤝 Katkıda Bulunma

Katkılarınızı bekliyoruz! Lütfen bir "Pull Request" açmadan önce bir "Issue" oluşturarak yapacağınız değişiklikleri tartışın.

## 📄 Lisans

Bu proje [MIT](LICENSE) lisansı ile lisanslanmıştır.
