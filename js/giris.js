const girisFormu = document.querySelector("#girisFormu");
const girisHata = document.querySelector("#girisHata");

girisFormu.addEventListener("submit", async function (olay) {
    olay.preventDefault();

    const adi = document.querySelector("#girisAdi").value.trim().toLowerCase();
    const sifre = document.querySelector("#girisSifre").value;

    const kullanici = kullanicilariAl().find(function (k) {
        return k.kullaniciAdi === adi;
    });

    if (kullanici === undefined) {
        girisHata.textContent = "Kullanıcı adı ya da şifre hatalı.";
        return;
    }

    const ozet = await ozetle(kullanici.tuz + sifre);

    if (ozet !== kullanici.sifreOzeti) {
        girisHata.textContent = "Kullanıcı adı ya da şifre hatalı.";
    } else {
        girisYap(adi);
        window.location.href = "kutuphane.html";
    }
});