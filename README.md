# GameShelfd

Bu proje BLM2537 Ağ Tabanlı Programlamaya Giriş dersi için geliştirdiğim bir oyun arşivi sitesidir (Letterboxd benzeri).

## Özellikler
* Hesap oluşturma ve giriş yapma (e-posta, kullanıcı adı, şifre kuralları), profil fotoğrafı sistemleri
*  Katalogdan arama kutusu aracılığıyla oyun seçip puan, durum ve yorum bilgileriyle profile arşivleme
* Profilde kayıtlı oyunları listeleme ve silme
* İstek listesi sistemi: ekleme, öncelik güncelleme ve silme
* Profildeki oyunların türlerine göre 5 adet (3 adet sevilen, 2 adet daha az tercih edilen) öneri oyun sistemi
* Rastgele oyun, haftanın oyunu, karanlık/aydınlık mod sekmeleri

## Kullanılan Teknolojiler
* HTML5: semantik etiketler, form ve tablo.
* CSS3: Flexbox ve Grid, CSS değişkenleri, medya sorgusuyla mobil uyum.
* JavaScript: DOM işlemleri, olaylar, form doğrulaması, localStorage ile veri saklama.

## Not
Veriler (hesaplar dahil) kullanıcının tarayıcısındaki `localStorage` içinde tutulur, sunucu yoktur. Şifreler özetlenerek saklanır ancak bu bir ders projesidir ve gerçek bir güvenlik sağlamaz.

## Nasıl açılır ve çalıştırılır?
Proje herhangi bir harici sunucu veya veritabanı kurulumu gerektirmez. Veriler `localStorage` belleğinde saklanır. Projeyi bilgisayarınızda çalıştırmak için aşağıdaki adımları izleyebilirsiniz:
1. Bu depoyu bilgisayarınıza indirin.
2. İndirdiğiniz proje klasörünü **Visual Code Studio (VS Code)** editörü ile açın.
3. VS Code içerisine **Live Server** eklentisinin kurulu olduğundan emin olun (soldaki eklentiler bölümünde **Live Server** adı ile aratıp kurabilirsiniz).
4. Klasör içerisindeki `index.html` dosyasına sağ tıklayıp **Open with Live Server** seçeneğine tıklayın.
5. Proje varsayılan tarayıcınızda açılacaktır.

## Geliştirici bilgileri
* **Yusuf Recep Sertkaya**
* **25290252**
* https://drive.google.com/drive/u/4/folders/1bJYGCULwwmW3Xtupj_wbO7JoJO37bBYn
