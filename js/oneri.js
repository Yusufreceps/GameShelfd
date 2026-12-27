let kayitlar = [];
if (aktifKullanici() !== null) {
    kayitlar = JSON.parse(localStorage.getItem(veriAnahtari("kutuphane"))) || [];
}

const mesaj = document.querySelector("#oneri-mesaj");
const listeler = document.querySelector("#oneri-listeleri");
const yakinListe = document.querySelector("#yakin-oneriler");
const kesifListe = document.querySelector("#kesif-oneriler");

const turPuanlari = {};
const profildekiIdler = [];

kayitlar.forEach(function (kayit) {
    profildekiIdler.push(kayit.oyunId);

    const oyun = katalog.find(function (o) {
        return o.id === kayit.oyunId;
    });

    if (oyun === undefined) {
        return;
    }

    oyun.turler.forEach(function (tur) {
        if (turPuanlari[tur] === undefined) {
            turPuanlari[tur] = 0;
        }
        turPuanlari[tur] += kayit.puan;
    });
});

const adaylar = katalog
    .filter(function (oyun) {
        return !profildekiIdler.includes(oyun.id);
    })
    .map(function (oyun) {
        let toplamPuan = 0;
        const ortak = [];
        const yeni = [];

        oyun.turler.forEach(function (tur) {
            if (turPuanlari[tur] !== undefined) {
                toplamPuan += turPuanlari[tur];
                ortak.push(tur);
            } else {
                yeni.push(tur);
            }
        });

        return {
            oyun: oyun,
            uyum: toplamPuan / oyun.turler.length,
            ortak: ortak,
            yeni: yeni
        };
    });

const yakinlar = adaylar
    .filter(function (a) {
        return a.uyum > 0;
    })
    .sort(function (a, b) {
        return b.uyum - a.uyum;
    })
    .slice(0, 3);

const kesifler = adaylar
    .filter(function (a) {
        return a.ortak.length > 0 && a.yeni.length > 0 && !yakinlar.includes(a);
    })
    .sort(function (a, b) {
        if (b.yeni.length !== a.yeni.length) {
            return b.yeni.length - a.yeni.length;
        }
        return b.uyum - a.uyum;
    })
    .slice(0, 2);

function ciz(liste, oneriler) {
    liste.textContent = "";

    if (oneriler.length === 0) {
        const bos = document.createElement("li");
        bos.textContent = "Şimdilik öneri yok.";
        liste.appendChild(bos);
        return;
    }

    oneriler.forEach(function (o) {
        const madde = document.createElement("li");
        madde.appendChild(oyunGorseli(o.oyun));
        liste.appendChild(madde);
    });
}

if (aktifKullanici() === null) {
    mesaj.textContent = "Öneri almak için ";
    const baglanti = document.createElement("a");
    baglanti.href = "giris.html";
    baglanti.textContent = "giriş yapın";
    mesaj.appendChild(baglanti);
    mesaj.append(".");
} else if (kayitlar.length === 0) {
    mesaj.textContent = "Öneri almak için profilinize oyun ekleyin.";
} else {
    mesaj.textContent = "";
    listeler.classList.remove("gizli");
    ciz(yakinListe, yakinlar);
    ciz(kesifListe, kesifler);
}