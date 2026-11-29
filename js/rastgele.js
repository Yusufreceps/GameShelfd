const oyunlar = [
    "Elden Ring",
    "The Witcher 3",
    "Hollow Knight",
    "Stardew Valley",
    "Hades",
    "Celeste",
    "Portal 2",
    "Red Dead Redemption 2",
    "Pokémon Platinum",
    "The Legend of Zelda: Ocarina of Tİme",
    "Resident Evil 2",
    "Oneshot",
    "Lies of P",
    "Assasin's Creed",
    "Hades",
    "Minecraft",
    "Dark Souls III",
    "Silksong",
    
];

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