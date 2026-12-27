const form = document.querySelector("#oyunFormu");
const hata = document.querySelector("#hataMesaji");
const arama = document.querySelector("#oyunArama");
const oneriler = document.querySelector("#oneriListesi");

let seciliOyun = null;

function oneriListesiniKapat() {
    oneriler.textContent = "";
    oneriler.classList.add("gizli");
}

arama.addEventListener("input", function () {
    hata.textContent = "";
    seciliOyun = null;
    const yazi = arama.value.trim().toLocaleLowerCase("tr");

    oneriler.textContent = "";

    if (yazi === "") {
        oneriler.classList.add("gizli");
        return;
    }

    const eslesenler = katalog.filter(function (oyun) {
        return oyun.ad.toLocaleLowerCase("tr").includes(yazi);
    }).slice(0, 6);

    if (eslesenler.length === 0) {
        const yok = document.createElement("li");
        yok.className = "yok";
        yok.textContent = "Listede yok";
        oneriler.appendChild(yok);
    } else {
        eslesenler.forEach(function (oyun) {
            const madde = document.createElement("li");
            madde.textContent = oyun.ad;
            madde.addEventListener("click", function () {
                seciliOyun = oyun;
                arama.value = oyun.ad;
                oneriListesiniKapat();
            });
            oneriler.appendChild(madde);
        });
    }

    oneriler.classList.remove("gizli");
});

document.addEventListener("click", function (olay) {
    if (!olay.target.closest(".arama-kutusu")) {
        oneriListesiniKapat();
    }
});

form.addEventListener("submit", function (olay) {
    olay.preventDefault();

    const puan = Number(document.querySelector("#puan").value);
    const platform = document.querySelector("#platform").value;
    const durum = document.querySelector('input[name="durum"]:checked');
    const yorum = document.querySelector("#yorum").value.trim();

    if (seciliOyun === null) {
        hata.textContent = "Lütfen listeden bir oyun seçin.";
    } else if (puan < 1 || puan > 10) {
        hata.textContent = "Puan 1 ile 10 arasında olmalı.";
    } else if (platform === "") {
        hata.textContent = "Lütfen bir platform seçin.";
    } else if (durum === null) {
        hata.textContent = "Lütfen oyunun durumunu seçin.";
    } else if (yorum.length > 200) {
        hata.textContent = "Yorum en fazla 200 karakter olabilir.";
    } else {
        const kayitlar = JSON.parse(localStorage.getItem(veriAnahtari("kutuphane"))) || [];

        const zatenVar = kayitlar.some(function (k) {
            return k.oyunId === seciliOyun.id;
        });

        if (zatenVar) {
            hata.textContent = "Bu oyun zaten profilinizde var.";
        } else {
            kayitlar.push({
                id: Date.now(),
                oyunId: seciliOyun.id,
                ad: seciliOyun.ad,
                platform: platform,
                puan: puan,
                durum: durum.value,
                yorum: yorum
            });
            localStorage.setItem(veriAnahtari("kutuphane"), JSON.stringify(kayitlar));

            hata.textContent = "Oyun profilinize eklendi!";
            form.reset();
            seciliOyun = null;
            oneriListesiniKapat();
        }
    }
});