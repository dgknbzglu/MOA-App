# MOA Design System v1.0 (uygulama sürümü v0.1)

## Kimlik
Renkler: kulüp logosundan esinlenen MOA mavisi (#285BAB), koyu lacivert (#08172B), beyaz; açık ve koyu yüzey paletleri. Orijinal logo kullanılır. Vurgu renkleri sadece sportif durum ve aktif seçim için.
Renk, boşluk, radius, tipografi değerleri src/theme/tokens.js içindedir; ekranlarda yeni tematik renk oluşturulmaz. Maç/marka alanları lacivert zemin kullanabilir. 4/8/12/16/24/32 boşluk sistemi, 8/12/18 köşe yuvarlaklığı. Okunabilir 12–16 pt içerik, 19–26 pt sayfa başlığı. Skor 32–34 pt.

## Navigasyon
5 ana sekme: Ana Sayfa · Maçlar · Takım · Lig · Daha Fazla.
Alt sekme sayısını sabit tut. Yeni özellikler uygun sekmenin altına detay olarak eklenir. Header ile alt bar sayfaların kendi koduna kopyalanmaz, App.js içindeki kabuk bileşeni yönetir. Ekranlar stack ile açılır ve geri dönüldüğünde filtreler korunur. Android geri hareketi desteklenir. Tema tercihi cihazda saklanır. Ekran genişliği büyük cihazlarda içerik için azami 660 px; cihaz güvenli alanı korunur.

## Ortak ekran/komponentler
- Screen: kaydırılabilir içerik alanı ve boşluk.
- Card: border, radius, etkileşim, tema.
- Txt ve Icon: yazı rengi, tipografi ve ikon seti.
- Section: başlık + ilgili eylem.
- Tabs ve SeasonPicker: sayfa filtreleri, sezon seçimi.
- MatchRow, MatchHero: maç durumuna duyarlı tek tip skor kartları.
- PlayerPhoto, Crest, Photo: içerik görseli; takım logosu için varsayılan.
- Notice / Empty: veri bulunmadığında veya bağlantı hazır olmadığında açıklama.
- Button / ListRow: standart mobil buton ve menü satırı.

Yeni ekleme sırasında ortak bileşen kullanılmalı; ekranın içinde farklı header, tema sistemi, navigasyon, hardcoded skor veya kopyalanmış kart oluşturulmamalı.

## Veri servisi sözleşmesi
Ekranlar doğrudan SQL, PHP sayfası ya da organizasyon API'si bilmemeli.
src/services/catalog.js yerel snapshot'ın sorgu katmanıdır. v0.2'de bu katman MOA API adapter'ı ve cache ile geliştirilecek. İçerik servisi, ekranlardan bağımsız kalır. Tarih Türkiye saat diliminde okunur; skorun gösterilmesi durum değerine bağlıdır. Null ile 0 eşdeğer değildir.
