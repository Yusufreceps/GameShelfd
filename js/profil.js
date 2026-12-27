const avatar = document.querySelector("#avatar");
const fotoSecimi = document.querySelector("#fotoSecimi");
const fotoKaldir = document.querySelector("#fotoKaldir");
const fotoHata = document.querySelector("#fotoHata");
const profilAdi = document.querySelector("#profilAdi");

function avatariCiz() {
    avatar.textContent = "";
    const foto = localStorage.getItem(veriAnahtari("foto"));

    if (foto !== null) {
        const resim = document.createElement("img");
        resim.src = foto;
        resim.alt = aktifKullanici() + " profil fotoğrafı";
        avatar.appendChild(resim);
    } else {
        avatar.textContent = aktifKullanici().charAt(0).toUpperCase();
    }
}

fotoSecimi.addEventListener("change", function () {
    const dosya = fotoSecimi.files[0];
    fotoHata.textContent = "";

    if (dosya === undefined) {
        return;
    }

    if (!dosya.type.startsWith("image/")) {
        fotoHata.textContent = "Lütfen bir resim dosyası seçin.";
        return;
    }

    if (dosya.size > 5 * 1024 * 1024) {
        fotoHata.textContent = "Dosya en fazla 5 MB olabilir.";
        return;
    }

    const okuyucu = new FileReader();

    okuyucu.addEventListener("load", function () {
        const resim = new Image();

        resim.addEventListener("load", function () {
            const boyut = 200;
            const tuval = document.createElement("canvas");
            tuval.width = boyut;
            tuval.height = boyut;

            const kenar = Math.min(resim.width, resim.height);
            const x = (resim.width - kenar) / 2;
            const y = (resim.height - kenar) / 2;

            tuval.getContext("2d").drawImage(resim, x, y, kenar, kenar, 0, 0, boyut, boyut);
            localStorage.setItem(veriAnahtari("foto"), tuval.toDataURL("image/jpeg", 0.85));
            avatariCiz();
            fotoSecimi.value = "";
        });

        resim.addEventListener("error", function () {
            fotoHata.textContent = "Resim okunamadı.";
        });

        resim.src = okuyucu.result;
    });

    okuyucu.readAsDataURL(dosya);
});

fotoKaldir.addEventListener("click", function () {
    localStorage.removeItem(veriAnahtari("foto"));
    avatariCiz();
});

if (aktifKullanici() !== null) {
    profilAdi.textContent = "@" + aktifKullanici();
    avatariCiz();
}