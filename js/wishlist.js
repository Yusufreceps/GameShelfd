const form = document.querySelector("#istekFormu");
const liste = document.querySelector("#istek-listesi");
const hata = document.querySelector("#istekHata");

let istekler = JSON.parse(localStorage.getItem("istekler")) || [];

function kaydet(){
    localStorage.setItem("istekler", JSON.stringify(istekler));
}

function listeyiCiz(){
    liste.textContent="";

    istekler.forEach(function (istek){
        const madde = document.createElement("li");
        madde.textContent = istek.ad + " (" + istek.platform + ", " + istek.oncelik + " öncelikli)";

        const silDügmesi = document.createElement("button");
        silDügmesi.textContent = "Sil";
        silDügmesi.addEventListener("click", function(){
            istekler=istekler.filter(function(diger){
                return diger.id !== istek.id;
            });
            kaydet();
            listeyiCiz();
        });

        madde.appendChild(silDügmesi);
        liste.appendChild(madde);
    });
}

form.addEventListener("submit", function(olay){
    olay.preventDefault();

    const ad =document.querySelector("#istekAdi").value.trim();
    const platform = document.querySelector("#istekPlatform").value;
    const oncelik = document.querySelector("#oncelik").value;

    if(ad.length<2){
        hata.textContent = "Oyun adı en az 2 karakter olmalı.";
    } else if (platform === ""){
        hata.textContent = "Lütfen bir playform seçin.";
    } else if (oncelik ===""){
        hata.textContent = "Lütfen bir öncelik seçin";
    } else{
        hata.textContent="";
        istekler.push({
            id: Date.now(),
            ad: ad,
            platform: platform,
            oncelik: oncelik
        });
        kaydet();
        listeyiCiz();
        form.reset();
    }
});

listeyiCiz();
