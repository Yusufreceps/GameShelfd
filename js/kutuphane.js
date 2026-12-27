const govde = document.querySelector("#oyunGovdesi");
const toplam = document.querySelector("#toplam");

let oyunlar = JSON.parse(localStorage.getItem(veriAnahtari("kutuphane"))) || [];

function kaydet() {
    localStorage.setItem(veriAnahtari("kutuphane"), JSON.stringify(oyunlar));
}

function hucre(sinif, yazi) {
    const td = document.createElement("td");
    td.className = sinif;
    td.textContent = yazi;
    return td;
}

function tabloyuCiz() {
    govde.textContent = "";

    oyunlar.forEach(function (oyun) {
        const satir = document.createElement("tr");

        const oyunHucresi = document.createElement("td");
        oyunHucresi.className = "oyun";

        const katalogOyunu = katalog.find(function (o) {
            return o.id === oyun.oyunId;
        });

        if (katalogOyunu !== undefined) {
            oyunHucresi.appendChild(oyunGorseli(katalogOyunu));
        } else {
            oyunHucresi.textContent = oyun.ad;
        }

        satir.appendChild(oyunHucresi);
        satir.appendChild(hucre("platform", oyun.platform));
        satir.appendChild(hucre("puan", oyun.puan));
        satir.appendChild(hucre("durum", oyun.durum));
        satir.appendChild(hucre("yorum", oyun.yorum));

        const silHucresi = document.createElement("td");
        silHucresi.className = "sil";

        const silDugmesi = document.createElement("button");
        silDugmesi.textContent = "Sil";
        silDugmesi.addEventListener("click", function () {
            oyunlar = oyunlar.filter(function (diger) {
                return diger.id !== oyun.id;
            });
            kaydet();
            tabloyuCiz();
        });

        silHucresi.appendChild(silDugmesi);
        satir.appendChild(silHucresi);
        govde.appendChild(satir);
    });

    toplam.textContent = "Kütüphanede " + oyunlar.length + " oyun var.";
}

tabloyuCiz();