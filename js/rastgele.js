const dugme = document.querySelector("#rastgele-dugme");
const sonuc = document.querySelector("#rastgele-sonuc");
const rastgeleMesaj = document.querySelector("#rastgele-mesaj");
const haftalikSonuc = document.querySelector("#haftanin-sonuc");

function oyunGoster(kutu, oyun) {
    kutu.textContent = "";
    kutu.appendChild(oyunGorseli(oyun));
}

dugme.addEventListener("click", function () {
    const sira = Math.floor(Math.random() * katalog.length);
    oyunGoster(sonuc, katalog[sira]);
    rastgeleMesaj.classList.add("gizli");
});

const haftaSayisi = Math.floor(Date.now() / (7 * 24 * 60 * 60 * 1000));
oyunGoster(haftalikSonuc, katalog[haftaSayisi % katalog.length]);