# MOA Official — v0.1.0
Foundation & Design System / iOS & Android

Bu ilk tasarım sürümüdür; canlı API kurulmamıştır. Sunucu ve eski site dosyaları değiştirilmemiştir.

## Snack Expo
1. ZIP'i çıkar. https://snack.expo.dev adresinde yeni bir Snack oluştur.
2. Proje dosyalarına `App.js`, `src/` ve `assets/` klasörlerini aynı yollarla aktar. Snack'in dosya içe aktarma özelliği kullandığın sürümde varsa klasörlerle birlikte kullan; yoksa proje ağacını aynı hiyerarşiyle oluşturup dosyaları ekle. `package.json` içindeki ek bağımlılıkları Snack'in seçtiği SDK ile uyumlu sürümlerde ekle. Node testleri ve dokümantasyon Snack için gerekli değildir.
3. SDK seçiminde Expo Go ile uyumlu sürümü kullan. Proje paketi güncel SDK 58'i hedefleyecek biçimde düzenlendi; Snack sürümü/cihaz SDK'sı farklıysa Snack'in uyumlu önerisini esas al. Özellikle `expo-image`, `expo-font`, `react-native-safe-area-context`, `@react-native-async-storage/async-storage` ve `@expo/vector-icons` gerekir. Doğrudan React/React Native/Expo sürümlerini Snack'te ayrıca zorlamaya gerek yoktur.
4. Önizleme için iOS / Android veya My Device seç. Expo Go ile QR kodu okut. Kaydetmek istersen kendi Expo hesabına giriş yap.

Bu pakette yayınlanmış Snack URL'si yoktur. Uygulama ZIP olarak teslim edilmiştir.

## Alternatif: bilgisayarda test
Node.js 22.13+ güncel bir LTS kullan.
Proje klasöründe:
```powershell
npm.cmd install
npx.cmd expo install --fix
npx.cmd expo start
```
Expo Go'da proje SDK'sıyla uyumlu sürüm gerekir. Gerekirse Snack'in uyumlu SDK'sıyla çalış veya development build oluştur.

## Neler var?
- Splash, ortak header, 5 sabit alt menü, geri hareketi/Android back, sekme ve filtre durumu korunur.
- Cihaz temasını takip eden, cihazda saklanan açık/koyu tema.
- Ana sayfa, fikstür, maç detay/olay/kadro/fotoğraf sekmeleri, kadro araması, oyuncu profili, gol/asist/maç sıralaması, lig merkezi.
- Haber listesi ve detay, maç albüm kayıtları, oyuncu fotoğraf eşleşme adedi, ayarlar ve yönetim paneli taslağı.
- Gerçek kulüp logosu, paketlenmiş oyuncu ve haber görselleri; rakip logoları web adreslerinden okunur ve başarısız olursa varsayılan görsel gösterilir.
- SQL yedeğinden 71 maç, 96 sezonlu oyuncu kaydı (aktif sezonda 26), 12 takım ve son 8 yayımlanmış haber. Sezonu '-' olan 1 oyuncu filtrelenir. Arşiv istatistikleri ayrı migration aşamasına bırakılmıştır.
- 21. sezondaki 6 kayıt tamamlanmış, 5 kayıt Planning. Geçmiş tarihli Planning maçlarda ekran skor göstermez. Puan durumu yalnızca kaydedilmiş takım sırasını gösterir; puan vb. alanlar mevcut değilse —.
- Galeri fotoğrafları orijinal ZIP'ten çıkarılmış olduğu için önizleme yok. Mevcut albüm sayfası / oyuncu fotoğraf sayıları yalnızca metadata. Haber gömülü videoları ilk sürümde metne dönüştürülmüştür, doğrudan YouTube maç videoları açılabilir.

## Test
```powershell
npm.cmd test
```
Veri testi Node tarafından çalıştırılmıştır. Kontroller: sezon/maç/kadro sayısı, sonuç durumu, boş istatistik, sıralama, kimlik sorgusu ve göreli varlık/yol bağlantıları. Expo bağımlılıkları bu ortamda kurulmadı; cihaz, native runtime ve görsel test henüz yapılmadı.

## Önemli
Bu sürümde yönetim paneli bir tasarım prototipidir. Şifre doğrulaması, veri yazma, push ve canlı senkronizasyon gerçekleştirmez. Pull-to-refresh gerçek API ile birlikte eklenecek. Uygulama mağazası paket kimliği, imza ve prod splash ikonu sonraki aşamada seçilecektir. v0.1 verileri yedek alınan zamana aittir.

Ayrıca `docs/DESIGN-SYSTEM.md` ve `docs/BACKEND-ANALIZI.md` dosyalarını incele.
