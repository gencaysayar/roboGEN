# roboGEN E-Ticaret Web Sitesi

**Haftalık Video Klasörü (Drive):** https://drive.google.com/drive/folders/1qnJVsDg6rpIo4ypUzblBXeT80mG-ePwt

## Haftalık Geliştirme Süreci

- **1. Hafta:** Proje temel iskeleti oluşturuldu. Git hesabı açıldı. `index.html` oluşturuldu.
- **2. Hafta:** Navbar (ortak menü) yapıldı. `hakkımızda.html` ve `urunler.html` yapıldı.
- **3. Hafta:** Afiş düzeni yapıldı (JS geçişi 6. haftada eklendi). Ürün kartları tasarımı yapıldı.
- **4. Hafta:** `@media` sorguları ile site mobil uyumlu hale getirildi.
- **5. Hafta:** `iletisim.html` ve `sepet.html` yapıldı. Sepet sayfası statik sayfa olarak tasarlandı (8. haftada JS ile dinamik hale getirildi). Gereksiz yorum satırları silindi.
- **6. Hafta:** Sepet ikon olarak güncellendi, sepet sayacı estetik açıdan yeniden ayarlandı. `urunler.json` dosyası (20 ürün ve `resimler/` görselleri) ve `script.js` oluşturuldu; `fetch()` ile ürün verileri dinamik olarak çekildi, `urunler/sensorler.html` ve `urunler/moduller.html` sayfalarında kategori filtreleme yapıldı. Ana sayfa afişine otomatik/tıklamalı geçiş ve iletişim formuna JS doğrulama (validation) eklendi.
- **7. Hafta:** `localStorage` ile sepete ekleme mantığı (`sepeteEkle`, `butonBagla`) kuruldu; aynı üründe adet artırma, tüm sayfalarda güncellenen sepet sayacı (`sayacGuncelle`), butonlarda `"Eklendi ✓"` geri bildirimi ve sağ alt köşede animasyonlu bildirim kutusu (`bildirimGoster`) eklendi. Değişiklikler GitHub'a yüklendi.
- **8. Hafta:** `sepet.html` tablosu `localStorage` verileriyle dinamik hale getirildi (`sepetiCiz`, `tabloBagla`). Adet artırma/azaltma (`adetDegis`), ürün silme (`urunSil`), siparişi tamamlama (`siparis_onayla`) ve genel toplam hesabı tamamlandı. Alt klasör görsel yolları için `data-yol`, mobil görünüm için yatay kaydırma (`.tablo_kapsayici`) ve adet butonu/sayı hizalama CSS düzenlemeleri yapıldı.
- **9. Hafta:** Projenin genel hata testleri (konsol kontrolü, sayfa geçişleri, sepet ekleme/silme/güncelleme akışı, iletişim formu doğrulama ve mobil görünüm testi) yapıldı. `README.md` dosyası çalıştırma adımlarını içerecek şekilde güncellendi ve final sınıf içi gösterimine hazırlanıldı.

## Kullanılan Teknolojiler

- HTML5 & CSS3 (Responsive / `@media` sorguları)
- JavaScript (Vanilla JS, DOM Manipülasyonu, `fetch()`)
- JSON (`urunler.json`)
- `localStorage` (Sepet veri yönetimi)
- Git & GitHub / GitHub Pages

## Çalıştırma Adımları

Tarayıcı CORS politikası nedeniyle `fetch()` ile `urunler.json` okuma işlemi dosyayı doğrudan çift tıklayarak (`file:///`) çalıştırıldığında çalışmaz. Projeyi yerelde çalıştırmak için:

1. Proje klasörünü **Visual Studio Code** ile açın.
2. **Live Server** eklentisini kurun.
3. `index.html` dosyasını açıp sağ alttaki **Go Live** butonuna tıklayın.
