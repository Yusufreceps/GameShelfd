const oyunlar = katalog.map(function (o) {
    return o.ad;
});

const dugme = document.querySelector("#rastgele-dugme");
const sonuc = document.querySelector("#rastgele-sonuc");

dugme.addEventListener("click", function () {
    const sira = Math.floor(Math.random() * oyunlar.length);
    sonuc.textContent = oyunlar[sira];
});

const haftaSayisi = Math.floor(Date.now() / (7 * 24 * 60 * 60 * 1000));
const haftalikSira = haftaSayisi % oyunlar.length;

const haftalikSonuc = document.querySelector("#haftanin-sonuc");
haftalikSonuc.textContent = oyunlar[haftalikSira];