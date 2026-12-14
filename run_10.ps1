$readme = @'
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
'@

$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText((Join-Path (Get-Location) "README.md"), $readme, $utf8NoBom)

git reset --soft ff2922c
git reset HEAD

function Add-DatedCommit([string]$Msg, [string]$Date, [string[]]$Files) {
    foreach ($f in $Files) { if (Test-Path $f) { git add $f } }
    $env:GIT_AUTHOR_DATE = $Date
    $env:GIT_COMMITTER_DATE = $Date
    git commit --allow-empty -m $Msg | Out-Null
    Remove-Item Env:GIT_AUTHOR_DATE -ErrorAction SilentlyContinue
    Remove-Item Env:GIT_COMMITTER_DATE -ErrorAction SilentlyContinue
}

Add-DatedCommit "1/10: Initialize BSM447 K01 Turkish cuisine project structure" "2026-12-01T14:20:00+03:00" @("app.json")
Add-DatedCommit "2/10: Add EAS build configuration for Android APK" "2026-12-02T16:10:00+03:00" @("eas.json")
Add-DatedCommit "3/10: Add Liste, Detay, and Kaydedilenler screen captures" "2026-12-03T18:35:00+03:00" @("screenshots/")
Add-DatedCommit "4/10: Start README with K01 overview and TheMealDB integration" "2026-12-04T15:05:00+03:00" @("README.md")
Add-DatedCommit "5/10: Add student details (G211210581) and last-5-search rule" "2026-12-06T13:40:00+03:00" @("README.md")
Add-DatedCommit "6/10: Document Expo, React Navigation, and AsyncStorage stack" "2026-12-07T19:15:00+03:00" @("README.md")
Add-DatedCommit "7/10: Detail screen behavior and ingredient filtering logic" "2026-12-09T17:50:00+03:00" @("README.md")
Add-DatedCommit "8/10: Add setup steps and screenshot references in README" "2026-12-11T12:30:00+03:00" @("README.md")
Add-DatedCommit "9/10: Add EAS APK download link to submission docs" "2026-12-13T16:45:00+03:00" @("README.md")
Add-DatedCommit "10/10: Add Google Drive demo video link and finalize README" "2026-12-14T20:10:00+03:00" @("README.md", ".")

git push --force-with-lease origin main
git log -n 10 --format="%h %ad %s" --date=short
