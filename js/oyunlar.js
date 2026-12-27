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
    { id: 42, ad: "EA Sports FC 26", turler: ["spor", "çok oyunculu"] },
    { id: 43, ad: "Rocket League", turler: ["spor", "yarış", "çok oyunculu", "rekabetçi"] },
    { id: 44, ad: "The Sims 4", turler: ["simülasyon", "rahatlatıcı"] },
    { id: 45, ad: "Cities: Skylines", turler: ["simülasyon", "strateji", "rahatlatıcı"] },
    { id: 46, ad: "Among Us", turler: ["çok oyunculu", "bağımsız"] },
    { id: 47, ad: "Undertale", turler: ["rpg", "bağımsız", "hikaye"] },
    { id: 48, ad: "Disco Elysium", turler: ["rpg", "hikaye", "bağımsız"] },
    { id: 49, ad: "God of War (2018)", turler: ["aksiyon", "macera", "hikaye", "fantezi"] },
    { id: 50, ad: "The Last of Us Part I", turler: ["hayatta kalma", "hikaye", "aksiyon"] },
        { id: 51, ad: "God of War Ragnarök", turler: ["aksiyon", "macera", "hikaye", "fantezi"] },
    { id: 52, ad: "Pragmata", turler: ["aksiyon", "bilim kurgu", "macera"] },
    { id: 53, ad: "Bloodborne", turler: ["soulslike", "aksiyon", "korku", "rpg"] },
    { id: 54, ad: "Lies of P", turler: ["soulslike", "aksiyon", "fantezi"] },
    { id: 55, ad: "Persona 4 Golden", turler: ["rpg", "hikaye", "sıra tabanlı"] },
    { id: 56, ad: "Persona 3 Reload", turler: ["rpg", "hikaye", "sıra tabanlı"] },
    { id: 57, ad: "Black Myth: Wukong", turler: ["aksiyon", "rpg", "fantezi", "soulslike"] },
    { id: 58, ad: "Doki Doki Literature Club!", turler: ["korku", "hikaye", "bağımsız"] },
    { id: 59, ad: "MiSide", turler: ["korku", "hikaye", "bağımsız"] },
    { id: 60, ad: "Elden Ring Nightreign", turler: ["soulslike", "aksiyon", "kooperatif", "fantezi"] },
    { id: 61, ad: "The Forest", turler: ["hayatta kalma", "korku", "açık dünya", "çok oyunculu"] },
    { id: 62, ad: "Sons of the Forest", turler: ["hayatta kalma", "korku", "açık dünya", "çok oyunculu"] },
    { id: 63, ad: "Clair Obscur: Expedition 33", turler: ["rpg", "sıra tabanlı", "hikaye", "fantezi"] },
    { id: 64, ad: "Helldivers 2", turler: ["nişancı", "kooperatif", "çok oyunculu", "bilim kurgu"] },
    { id: 65, ad: "It Takes Two", turler: ["kooperatif", "platform", "macera", "bulmaca"] },
    { id: 66, ad: "A Way Out", turler: ["kooperatif", "macera", "hikaye", "aksiyon"] },
    { id: 67, ad: "Tekken 7", turler: ["dövüş", "çok oyunculu", "rekabetçi"] },
    { id: 68, ad: "Tekken 8", turler: ["dövüş", "çok oyunculu", "rekabetçi"] },
    { id: 69, ad: "Street Fighter 6", turler: ["dövüş", "çok oyunculu", "rekabetçi"] },
    { id: 70, ad: "Onimusha: Way of the Sword", turler: ["aksiyon", "macera", "fantezi"] },
    { id: 71, ad: "Devil May Cry 5", turler: ["aksiyon", "fantezi"] },
    { id: 72, ad: "Resident Evil (2002)", turler: ["korku", "hayatta kalma", "bulmaca"] },
    { id: 73, ad: "Resident Evil 2 Remake", turler: ["korku", "hayatta kalma", "aksiyon"] },
    { id: 74, ad: "Resident Evil 3 Remake", turler: ["korku", "hayatta kalma", "aksiyon"] },
    { id: 75, ad: "Resident Evil 3: Nemesis (1999)", turler: ["korku", "hayatta kalma", "aksiyon"] },
    { id: 76, ad: "Resident Evil 5", turler: ["aksiyon", "korku", "kooperatif"] },
    { id: 77, ad: "Resident Evil 7: Biohazard", turler: ["korku", "hayatta kalma"] },
    { id: 78, ad: "Resident Evil Village", turler: ["korku", "aksiyon", "hayatta kalma"] },
    { id: 79, ad: "The Walking Dead: The Telltale Definitive Series", turler: ["hikaye", "macera", "hayatta kalma"] },
    { id: 80, ad: "Silent Hill f", turler: ["korku", "hikaye"] },
    { id: 81, ad: "Silent Hill: Townfall", turler: ["korku", "hikaye"] },
    { id: 82, ad: "ARC Raiders", turler: ["nişancı", "hayatta kalma", "çok oyunculu", "bilim kurgu"] },
    { id: 83, ad: "Hollow Knight: Silksong", turler: ["soulslike", "platform", "macera", "bağımsız"] },
    { id: 84, ad: "Dark Souls: Remastered", turler: ["soulslike", "rpg", "fantezi"] },
    { id: 85, ad: "Dark Souls II", turler: ["soulslike", "rpg", "fantezi"] },
    { id: 86, ad: "Crimson Desert", turler: ["açık dünya", "aksiyon", "rpg", "fantezi"] },
    { id: 87, ad: "Baldur's Gate 3", turler: ["rpg", "sıra tabanlı", "fantezi", "hikaye"] },
    { id: 88, ad: "Marvel's Spider-Man Remastered", turler: ["aksiyon", "açık dünya", "hikaye"] },
    { id: 89, ad: "OneShot: World Machine Edition", turler: ["bulmaca", "macera", "hikaye", "bağımsız"] },
    { id: 90, ad: "Left 4 Dead 2", turler: ["nişancı", "kooperatif", "çok oyunculu", "korku"] },
    { id: 91, ad: "Phantom Blade Zero", turler: ["aksiyon", "fantezi"] },
    { id: 92, ad: "Dead by Daylight", turler: ["korku", "çok oyunculu", "hayatta kalma"] },
    { id: 93, ad: "Kingdom Come: Deliverance", turler: ["rpg", "açık dünya", "hikaye"] },
    { id: 94, ad: "Kingdom Come: Deliverance II", turler: ["rpg", "açık dünya", "hikaye"] },
    { id: 95, ad: "Little Nightmares", turler: ["korku", "platform", "bulmaca", "macera"] },
    { id: 96, ad: "Little Nightmares II", turler: ["korku", "platform", "bulmaca", "macera"] },
    { id: 97, ad: "Slime Rancher", turler: ["simülasyon", "rahatlatıcı", "macera"] },
    { id: 98, ad: "Slime Rancher 2", turler: ["simülasyon", "rahatlatıcı", "macera"] },
    { id: 99, ad: "Red Dead Redemption", turler: ["açık dünya", "hikaye", "aksiyon"] }
];

function dosyaAdi(ad) {
    return ad
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/ı/g, "i")
        .replace(/'/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

function oyunGorseli(oyun) {
    const kutu = document.createElement("div");
    kutu.className = "oyun-gorseli";
    kutu.title = oyun.ad;

    const uzantilar = ["jpg", "png", "webp", "jpeg"];
    const taban = "img/oyunlar/" + dosyaAdi(oyun.ad);
    let deneme = 0;

    const resim = document.createElement("img");
    resim.alt = oyun.ad;
    resim.src = taban + "." + uzantilar[deneme];

    resim.addEventListener("error", function () {
        deneme++;

        if (deneme < uzantilar.length) {
            resim.src = taban + "." + uzantilar[deneme];
        } else {
            resim.remove();
            kutu.classList.add("gorselsiz");
            kutu.style.backgroundColor = "hsl(" + ((oyun.id * 47) % 360) + ", 45%, 35%)";
            kutu.textContent = oyun.ad;
        }
    });

    kutu.appendChild(resim);
    return kutu;
}