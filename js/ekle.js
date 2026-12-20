const form = document.querySelector("#oyunFormu");
const hata = document.querySelector("#hataMesaji");

form.addEventListener("submit", function (olay) {
    olay.preventDefault();

    const ad = document.querySelector("#oyunAdi").value.trim();
    const puan = Number(document.querySelector("#puan").value);
    const platform = document.querySelector("#platform").value;
    const tur = document.querySelector("#tur").value;
    const durum = document.querySelector('input[name="durum"]:checked');
    const yorum = document.querySelector("#yorum").value.trim();

    if (ad.length < 2) {
        hata.textContent = "Oyun adı en az 2 karakter olmalı.";
    } else if (puan < 1 || puan > 10) {
        hata.textContent = "Puan 1 ile 10 arasında olmalı.";
    } else if (platform === "") {
        hata.textContent = "Lütfen bir platform seçin.";
    } else if (tur === "") {
        hata.textContent = "Lütfen bir tür seçin.";
    } else if (durum === null) {
        hata.textContent = "Lütfen oyunun durumunu seçin.";
    } else if (yorum.length > 200) {
        hata.textContent = "Yorum en fazla 200 karakter olabilir.";
    } else {
        const oyunlar = JSON.parse(localStorage.getItem("kutuphane")) || [];
        oyunlar.push({
            id: Date.now(),
            ad: ad,
            platform: platform,
            tur: tur,
            puan: puan,
            durum: durum.value,
            yorum: yorum
        });
        localStorage.setItem("kutuphane", JSON.stringify(oyunlar));

        hata.textContent = "Oyun profilinize eklendi!";
        form.reset();
    }
});