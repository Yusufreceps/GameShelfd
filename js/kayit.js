const kayitFormu = document.querySelector("#kayitFormu");
const kayitHata = document.querySelector("#kayitHata");

kayitFormu.addEventListener("submit", async function (olay) {
    olay.preventDefault();

    const eposta = document.querySelector("#kayitEposta").value.trim().toLowerCase();
    const adi = document.querySelector("#kayitAdi").value.trim().toLowerCase();
    const sifre = document.querySelector("#kayitSifre").value;
    const sifre2 = document.querySelector("#kayitSifre2").value;
    const kullanicilar = kullanicilariAl();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(eposta)) {
        kayitHata.textContent = "Geçerli bir e-posta adresi girin.";
    } else if (!/^[a-z0-9_]{3,20}$/.test(adi)) {
        kayitHata.textContent = "Kullanıcı adı 3-20 karakter olmalı, sadece harf (a-z), rakam ve _ içerebilir.";
    } else if (sifre.length < 8) {
        kayitHata.textContent = "Şifre en az 8 karakter olmalı.";
    } else if (!/[A-Z]/.test(sifre)) {
        kayitHata.textContent = "Şifre en az bir büyük harf içermeli.";
    } else if (!/[a-z]/.test(sifre)) {
        kayitHata.textContent = "Şifre en az bir küçük harf içermeli.";
    } else if (!/[0-9]/.test(sifre)) {
        kayitHata.textContent = "Şifre en az bir rakam içermeli.";
    } else if (sifre !== sifre2) {
        kayitHata.textContent = "Şifreler aynı değil.";
    } else if (kullanicilar.some(function (k) { return k.kullaniciAdi === adi; })) {
        kayitHata.textContent = "Bu kullanıcı adı alınmış.";
    } else if (kullanicilar.some(function (k) { return k.eposta === eposta; })) {
        kayitHata.textContent = "Bu e-posta ile zaten bir hesap var.";
    } else {
        const tuz = crypto.randomUUID();
        const sifreOzeti = await ozetle(tuz + sifre);

        kullanicilar.push({
            id: Date.now(),
            eposta: eposta,
            kullaniciAdi: adi,
            tuz: tuz,
            sifreOzeti: sifreOzeti
        });
        kullanicilariKaydet(kullanicilar);
        girisYap(adi);
        window.location.href = "kutuphane.html";
    }
});