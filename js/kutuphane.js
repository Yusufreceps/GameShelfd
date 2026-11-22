const satirlar = document.querySelectorAll("tbody tr");
const toplam = document.querySelector("#toplam");

toplam.textContent = "Kütüphanede " + satirlar.length + " oyun var.";