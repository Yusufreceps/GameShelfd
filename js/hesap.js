function kullanicilariAl() {
    return JSON.parse(localStorage.getItem("kullanicilar")) || [];
}

function kullanicilariKaydet(liste) {
    localStorage.setItem("kullanicilar", JSON.stringify(liste));
}

function aktifKullanici() {
    return localStorage.getItem("aktifKullanici");
}

function girisYap(kullaniciAdi) {
    localStorage.setItem("aktifKullanici", kullaniciAdi);
}

function cikisYap() {
    localStorage.removeItem("aktifKullanici");
}

function veriAnahtari(isim) {
    return isim + "_" + aktifKullanici();
}

async function ozetle(yazi) {
    const veri = new TextEncoder().encode(yazi);
    const ozet = await crypto.subtle.digest("SHA-256", veri);
    return Array.from(new Uint8Array(ozet))
        .map(function (b) {
            return b.toString(16).padStart(2, "0");
        })
        .join("");
}

function sayfaKurallariniUygula() {
    const giris = aktifKullanici() !== null;

    if (document.body.hasAttribute("data-giris-gerekli") && !giris) {
        window.location.replace("giris.html");
        return;
    }

    if (document.body.hasAttribute("data-misafir") && giris) {
        window.location.replace("kutuphane.html");
        return;
    }

    const ustBolum = document.querySelector("header");

    if (giris && ustBolum !== null) {
        const cikisDugmesi = document.createElement("button");
        cikisDugmesi.id = "cikisDugmesi";
        cikisDugmesi.textContent = "Çıkış yap (" + aktifKullanici() + ")";
        cikisDugmesi.addEventListener("click", function () {
            cikisYap();
            window.location.href = "index.html";
        });
        ustBolum.appendChild(cikisDugmesi);
    }
}

sayfaKurallariniUygula();