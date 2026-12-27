const form = document.querySelector("#istekFormu");
const liste = document.querySelector("#istek-listesi");
const hata = document.querySelector("#istekHata");

let istekler = JSON.parse(localStorage.getItem(veriAnahtari("istekler"))) || [];

function kaydet() {
    localStorage.setItem(veriAnahtari("istekler"), JSON.stringify(istekler));
}

function listeyiCiz() {
    liste.textContent = "";

    istekler.forEach(function (istek) {
        const madde = document.createElement("li");
        madde.textContent = istek.ad + " (" + istek.platform + ") öncelik: ";

        const oncelikSecimi = document.createElement("select");
        ["Yüksek", "Orta", "Düşük"].forEach(function (secenek) {
            const o = document.createElement("option");
            o.value = secenek;
            o.textContent = secenek;
            if (secenek === istek.oncelik) {
                o.selected = true;
            }
            oncelikSecimi.appendChild(o);
        });

        oncelikSecimi.addEventListener("change", function () {
            istek.oncelik = oncelikSecimi.value;
            kaydet();
        });

        const silDugmesi = document.createElement("button");
        silDugmesi.textContent = "Sil";
        silDugmesi.addEventListener("click", function () {
            istekler = istekler.filter(function (diger) {
                return diger.id !== istek.id;
            });
            kaydet();
            listeyiCiz();
        });

        madde.appendChild(oncelikSecimi);
        madde.appendChild(silDugmesi);
        liste.appendChild(madde);
    });
}

form.addEventListener("submit", function (olay) {
    olay.preventDefault();

    const ad = document.querySelector("#istekAdi").value.trim();
    const platform = document.querySelector("#istekPlatform").value;
    const oncelik = document.querySelector("#oncelik").value;

    if (ad.length < 2) {
        hata.textContent = "Oyun adı en az 2 karakter olmalı.";
    } else if (platform === "") {
        hata.textContent = "Lütfen bir platform seçin.";
    } else if (oncelik === "") {
        hata.textContent = "Lütfen bir öncelik seçin.";
    } else {
        hata.textContent = "";
        istekler.push({
            id: Date.now(),
            ad: ad,
            platform: platform,
            oncelik: oncelik
        });
        kaydet();
        listeyiCiz();
        form.reset();
    }
});

listeyiCiz();