const katalog = [
    { id: 1, ad: "Elden Ring", turler: ["soulslike", "açık dünya", "rpg", "fantezi"] },
    { id: 2, ad: "Dark Souls III", turler: ["soulslike", "rpg", "fantezi"] },
    { id: 3, ad: "Sekiro: Shadows Die Twice", turler: ["soulslike", "aksiyon", "macera"] },
    { id: 4, ad: "Hollow Knight", turler: ["soulslike", "platform", "bağımsız", "macera"] },
    { id: 5, ad: "The Witcher 3", turler: ["rpg", "açık dünya", "hikaye", "fantezi"] },
    { id: 6, ad: "Skyrim", turler: ["rpg", "açık dünya", "fantezi"] },
    { id: 7, ad: "Red Dead Redemption 2", turler: ["açık dünya", "hikaye", "aksiyon"] },
    { id: 8, ad: "Grand Theft Auto V", turler: ["açık dünya", "aksiyon", "çok oyunculu"] },
    { id: 9, ad: "Cyberpunk 2077", turler: ["rpg", "açık dünya", "bilim kurgu", "hikaye"] },
    { id: 10, ad: "Mass Effect 2", turler: ["rpg", "bilim kurgu", "hikaye"] },
    { id: 11, ad: "Fallout: New Vegas", turler: ["rpg", "açık dünya", "bilim kurgu"] },
    { id: 12, ad: "Zelda: Breath of the Wild", turler: ["macera", "açık dünya", "fantezi"] },
    { id: 13, ad: "Hades", turler: ["roguelike", "aksiyon", "bağımsız"] },
    { id: 14, ad: "Dead Cells", turler: ["roguelike", "platform", "aksiyon", "bağımsız"] },
    { id: 15, ad: "Celeste", turler: ["platform", "bağımsız", "hikaye"] },
    { id: 16, ad: "Stardew Valley", turler: ["simülasyon", "bağımsız", "rahatlatıcı"] },
    { id: 17, ad: "Terraria", turler: ["hayatta kalma", "macera", "bağımsız", "çok oyunculu"] },
    { id: 18, ad: "Minecraft", turler: ["hayatta kalma", "açık dünya", "çok oyunculu", "simülasyon"] },
    { id: 19, ad: "Portal 2", turler: ["bulmaca", "bilim kurgu", "hikaye"] },
    { id: 20, ad: "The Witness", turler: ["bulmaca", "açık dünya", "bağımsız"] },
    { id: 21, ad: "Half-Life 2", turler: ["nişancı", "bilim kurgu", "hikaye"] },
    { id: 22, ad: "DOOM Eternal", turler: ["nişancı", "aksiyon"] },
    { id: 23, ad: "Counter-Strike 2", turler: ["nişancı", "çok oyunculu", "rekabetçi"] },
    { id: 24, ad: "Valorant", turler: ["nişancı", "çok oyunculu", "rekabetçi"] },
    { id: 25, ad: "Overwatch 2", turler: ["nişancı", "çok oyunculu"] },
    { id: 26, ad: "Apex Legends", turler: ["nişancı", "çok oyunculu", "hayatta kalma"] },
    { id: 27, ad: "League of Legends", turler: ["strateji", "çok oyunculu", "rekabetçi"] },
    { id: 28, ad: "Civilization VI", turler: ["strateji", "simülasyon", "sıra tabanlı"] },
    { id: 29, ad: "Age of Empires II", turler: ["strateji", "çok oyunculu"] },
    { id: 30, ad: "XCOM 2", turler: ["strateji", "bilim kurgu", "sıra tabanlı"] },
    { id: 31, ad: "Fire Emblem: Three Houses", turler: ["strateji", "rpg", "sıra tabanlı", "hikaye"] },
    { id: 32, ad: "Pokémon Emerald", turler: ["rpg", "macera", "sıra tabanlı"] },
    { id: 33, ad: "Persona 5 Royal", turler: ["rpg", "hikaye", "sıra tabanlı"] },
    { id: 34, ad: "Final Fantasy VII", turler: ["rpg", "hikaye", "sıra tabanlı", "fantezi"] },
    { id: 35, ad: "Resident Evil 4", turler: ["korku", "aksiyon", "hayatta kalma"] },
    { id: 36, ad: "Silent Hill 2", turler: ["korku", "hikaye"] },
    { id: 37, ad: "Outlast", turler: ["korku", "hayatta kalma"] },
    { id: 38, ad: "Amnesia: The Dark Descent", turler: ["korku", "bulmaca"] },
    { id: 39, ad: "Alien: Isolation", turler: ["korku", "bilim kurgu", "hayatta kalma"] },
    { id: 40, ad: "Forza Horizon 5", turler: ["yarış", "açık dünya"] },
    { id: 41, ad: "Mario Kart 8 Deluxe", turler: ["yarış", "çok oyunculu"] },
    { id: 42, ad: "EA Sports FC 24", turler: ["spor", "çok oyunculu"] },
    { id: 43, ad: "Rocket League", turler: ["spor", "yarış", "çok oyunculu", "rekabetçi"] },
    { id: 44, ad: "The Sims 4", turler: ["simülasyon", "rahatlatıcı"] },
    { id: 45, ad: "Cities: Skylines", turler: ["simülasyon", "strateji", "rahatlatıcı"] },
    { id: 46, ad: "Among Us", turler: ["çok oyunculu", "bağımsız"] },
    { id: 47, ad: "Undertale", turler: ["rpg", "bağımsız", "hikaye"] },
    { id: 48, ad: "Disco Elysium", turler: ["rpg", "hikaye", "bağımsız"] },
    { id: 49, ad: "God of War (2018)", turler: ["aksiyon", "macera", "hikaye", "fantezi"] },
    { id: 50, ad: "The Last of Us Part I", turler: ["hayatta kalma", "hikaye", "aksiyon"] }
];

function oyunGorseli(oyun) {
    const kutu = document.createElement("div");
    kutu.className = "oyun-gorseli";
    kutu.title = oyun.ad;

    const resim = document.createElement("img");
    resim.src = "img/oyunlar/" + oyun.id + ".jpg";
    resim.alt = oyun.ad;

    resim.addEventListener("error", function () {
        resim.remove();
        kutu.classList.add("gorselsiz");
        kutu.style.backgroundColor = "hsl(" + ((oyun.id * 47) % 360) + ", 45%, 35%)";
        kutu.textContent = oyun.ad;
    });

    kutu.appendChild(resim);
    return kutu;
}