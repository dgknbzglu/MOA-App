# MOA Backend — mevcut dosya ve SQL incelemesi

Bu belge paylaşılmış klasör/SQL yedeğine dayalıdır. Uzak sunucuda API çağrısı, veritabanı yazımı veya güvenlik testi gerçekleştirilmemiştir.

## 1. Veri kaynakları
Organizasyon API kodları:
| Dosya | Kaynak | İşlev |
|---|---|---|
| dbadmin/f.php | POST /match/page/short, {"leagueId":18} | Kulübün fikstür ve sonuçlarının upsert işlemi |
| dbadmin/k.php | GET /players/{id}?season_id=4&league_id=18 | Oyuncu profil bilgileri (elle ID listesi) |
| dbadmin/k.php | GET /statistics/players/{id}?season_id=4&league_id=18 | Oyuncu maç/gol/asist/kart toplamları |
| dbadmin/t.php, puan-durumu.php, index.php | GET /statistics/team/score?season_id=4&league_id=18 | Lig puan durumu; teams tablosuna yalnız sıra/logo/ad yazılır |
| mac-sonucu.php | GET /match/{id} | Tekil maç |
| mac-sonucu.php | GET /match/{id}/events | Maç olayları |
| mac-sonucu.php | GET /statistics/players/match/{id}?team_id={id} | Takımın maç bazlı oyuncu istatistikleri / kadro |
| fold/gol-kralligi.php | GET /statistics/top-scorers?season_id=3&league_id=5 | Eski sezon gol krallığı |
| oyuncu.php | POST /match/page/short | Oyuncu geçmişi için maç listesi |

Base URL: https://api.anadoluligi.com. 21. sezonda koddaki değer season_id=4, league_id=18. Kurulum sonrası yanıt şemaları, sayfalama, kullanım koşulları ve oran sınırları doğrulanmalıdır. Sezonun adı 21 olsa da external season_id 4; ikisi aynı şey değildir. Farklı sezonların API kimlikleri ayrı tabloda tutulmalı.

## 2. Yedekte görülen veri ve sorunlar
- ayarlar.active_season: Anadolu Ligi 21. Sezon.
- matches: 71 kayıt; 21. sezon 11 maç: 6 Played, 5 Planning. Planning kayıtlarında tarih geçmiş ve skor alanı dolu. Bunlar otomatik olarak tamamlanmış sayılmaz. Teyit kuyruğu gerek.
- matches.id iç kimlik, match_id organizasyon/legacy kimliği. Eski 709100xx kimliklerinin organizasyon API'sinde gerçekten mevcut olduğu varsayılmamalı.
- players: 97 satır; 26 aktif sezon. Oyuncu ID'leri k.php dosyasında elle listeleniyor. Yeni oyuncu keşif endpoint'i henüz doğrulanmadı. Sezon toplamı oyuncu kimliğinden ayrılmalı; eski sezonların istatistiğinin üzerine yazılmamalı.
- archived_players_stats: 25 geçmiş satır. Bir kısmı sezon adı/tarih metniyle tanımlı; kontrollü eşleştirilip taşınmalı. İsim benzerliği tek başına kalıcı oyuncu kimliği değildir.
- teams: 12 takım ve sıra; puan, gol, averaj, O/G/B/M ve sezon kimliği kayıtlı değil. season_standings tablosu eklenecek. Güncel resmi puan tablosu API'den depolanacak.
- news: 40 kayıt; içeriği ve yayın görünürlüğü var. Haberlerde HTML ve iframe içerikleri mevcut; mobil API'de temiz metin + doğrulanmış medya alanlarına dönüştürülecek.
- slider: 2 aktif kayıt. Prototipte mevcut medyadan bir banner seçildi.
- players_photo: 81 etiketleme kaydı; oyuncu ad/soyad + fotoğraf yolu. Bu yöntem oyuncu sezonuna/ID'ye bağlı değil, doğrulama gerek.
- drive_photos: şema var, yedekte INSERT kaydı yok. Fotoğrafların yerel arşiv klasörleri içeriksiz. Sunucuda mevcut orijinal arşive dokunmadan envanter çıkarılacak.

## 3. Önerilen merkezi yapı
Mevcut cPanel PHP/PDO + MySQL/MariaDB korunur, uygulama sadece sürümlenmiş kendi API'mizi tüketir:
- /api/v1/bootstrap (aktif sezon, kulüp, sürüm, son senkronizasyon)
- /api/v1/matches?season=&status=, /matches/{internal_id}
- /api/v1/players?season=, /players/{id}?season=
- /api/v1/standings?season=, /statistics?season=&metric=
- /api/v1/news, /news/{id}, /albums, /albums/{id}, /players/{id}/photos
- /api/v1/admin/... (yetkilendirilmiş)
Bu yollar öneridir ve henüz uygulanmış değildir. Geriye uyumluluk için mevcut web sayfalarının kullandığı tablolar silinmeyecek, kademeli geçiş uygulanacak.

Yeni model: seasons, teams (stable source_id), canonical_players, player_seasons, match_events, match_player_stats, season_standings, albums, photos, photo_player_tags, sync_jobs, source_snapshots, manual_overrides ve admin audit log. Mevcut matches/news gibi tablolar korunup yeni kolon veya geçiş tablolarıyla ilişkilendirilebilir.

Cron/worker: fikstür 30 dk, sonuç 5 dk (maç günlerinde), puan 15 dk, oyuncu verisi 30–60 dk, fotoğraf 30 dk öneri. Yanıt doğrulama, timeout, HTTP status, retry/backoff, kilit, cursor/pagination, idempotent upsert. Harici API hatasında son başarılı veri silinmez. Elle yapılan düzeltme separate override alanında tutulur. active_season metin eşitliği yerine season_id kullanılır.
Kullanıcının önceki verileri ve hosting arşivi korunacaktır; migration kopya üzerinde ön test edilmeli.

## 4. Google Drive ve fotoğraflar
Mevcut dbadmin/d.php klasör ID'si üzerinden Google Drive v3 dosya listesini sayfalayarak alıyor, file_id ile aynı kaydın tekrar eklenmesini kontrol ediyor. dbadmin/ajax_download_photos.php işlenmemiş kayıtları GET season/limit ile alıp assets/sezonfotolar/{season}/{folder} altında orijinal JPG ve thumbs altında 300px JPEG oluşturuyor; processed=1 işaretliyor. dkayitone.php eski sabit klasörlü tekil indirme yolu. Paylaşılan kodda maç fotoğrafı işçisi JPEG küçük resim oluşturuyor; haber ve slider ise WebP oluşturuyor.

Plan:
- Organizasyon klasörleri otomatik keşfedilebiliyorsa takım adı eşleştirmesiyle aday üret; ilk aşamada admin klasör/maç eşlemesini onaylar. Sadece izin verilen Drive dosyaları işlenir.
- Var olan arşivi silmeden, tarayıp DB metadata ile ilişkilendir.
- Kalıcı file_id + sha256, indirme kuyruğu, doğrulanmış MIME ve dosya boyutu; güvenli klasör isimleri.
- Orijinal dosyayı ayrı sakla, görüntüleme için 1600–1920px WebP, listeler için 300–400px thumbnail; işlem tamamlanmadan processed=1 yapma.
- İndirme tekrarları ve bozuk görsel kontrolü, dosya atomik kaydı, ayrı yedek.
- Fotoğraf-oyuncu etiketleri canonical player ID ile çoktan çoğa bağlanır; ilk sürüm manuel toplu etiketleme. Sonra forma numarası/OCR + takım rengi ve maç kadrosundan aday önerisi; yönetici onayı. Yüz biyometrisi kullanılmadan önce veri işleme izinleri ve hukuki gereklilikler ayrıca değerlendirilir.
- Google Drive klasörüne erişim ve yeniden yayınlama yetkisi doğrulanmalıdır.

## 5. Güvenlik önceliği
Mevcut kaynak dosyalarında düz metin veritabanı bağlantı bilgileri, Drive erişim anahtarı ve yönetim bilgileri bulunuyor. Bunlar yeni uygulama paketine alınmadı; değiştirilmesi/rotasyonu önerilir. Yeni API'de sırlar web root dışındaki env/config dosyasında, yönetici parola hash'i ve rate-limit, kısa ömürlü token ve rol kontrolü. Bazı eski güncelleme betikleri doğrudan çağrılabilir yapıda ve dosyanın kendi içinde oturum kontrolü görünmüyor. Canlıda gerçekten erişilebildiği test edilmedi. Sunucu görevlerini web root dışında CLI cron'a taşı, web'den yazma işlemlerini merkezi auth ve CSRF/uygun token denetimine bağla. t.php'de TLS doğrulamasını kapatan ayar kaldırılmalı. SQL yedeği ziyaretçi IP'leri, oturumlar ve iletişim mesajları gibi özel kayıtlar da içerdiğinden mobil pakete ham SQL eklenmemiştir.
