# BSM447 – Türk Mutfağı Rehberi (K01)

Bu proje, **BSM447** dersi kapsamında **K01 (Türk Mutfağı)** konusu için **Expo / React Native** kullanılarak geliştirilmiş mobil uygulamadır. Uygulama, **TheMealDB** API üzerinden Türk mutfağına ait tarifleri listeler, tarif detaylarını gösterir, favori tarifleri kalıcı olarak saklar ve son 5 arama geçmişini (Son 5 arama) yönetir.

## Öğrenci ve Proje Bilgileri
- **Öğrenci No:** G211210581
- **Ad Soyad:** Hüseyin Hasanato
- **Ders:** BSM447
- **Konu:** K01 – Türk Mutfağı
- **Ek Kural:** Son 5 arama geçmişi (Son 5 arama)
- **GitHub Deposu:** https://github.com/HuseyinHasanato/bsm447-odev-g211210581

## Kullanılan Teknolojiler ve Kütüphaneler
- **Expo / React Native**
- **React Navigation** (Bottom Tabs + Native Stack)
- **@expo/vector-icons**
- **AsyncStorage** (@react-native-async-storage/async-storage)
- **EAS Build** (com.g211210581.TurkLezzetleri)
- **TheMealDB API**

## Ekranlar ve Özellikler
1. **Liste Ekranı (Liste):** Türk mutfağı yemeklerini API üzerinden getirir, arama/filtreleme imkânı sunar ve tıklanabilir **Son 5 arama** geçmişini gösterir.
2. **Detay Ekranı (Detay):** Seçilen tarifin verilerini route.params üzerinden alır, strIngredient1..20 ve strMeasure1..20 alanlarını eşleştirip boş olanları filtreleyerek malzeme listesini ve hazırlanış adımlarını sunar; mevcutsa YouTube bağlantısını (strYoutube) açar ve favori ekleme/çıkarma işlemi sağlar.
3. **Kaydedilenler Ekranı (Kaydedilenler):** AsyncStorage üzerinde tutulan favori tarifleri listeler ve uygulama kapatılıp yeniden açıldığında verileri korur.

## Kurulum ve Çalıştırma
npm install
npx expo start

## Ekran Görüntüleri
- **Liste ve Son 5 Arama Ekranı:** ![Liste Ekranı](./screenshots/liste.jpeg)
- **Detay Ekranı:** ![Detay Ekranı](./screenshots/detay.jpeg)
- **Kaydedilenler Ekranı:** ![Kaydedilenler Ekranı](./screenshots/kaydedilenler.jpeg)

## APK ve Tanıtım Videosu
- **APK Bağlantısı:** [APK İndir](https://expo.dev/artifacts/eas/SP6AK2oqiFpcmyGgNx1tURRikGn77meFe4j6EmWt258.apk)
- **Tanıtım Videosu (En fazla 1 dakika):** [Uygulama Videosunu İzle](https://drive.google.com/file/d/1o0neb3rCA5Zq7rEae9jgqOwB1aHCrvfS/view?usp=drivesdk)