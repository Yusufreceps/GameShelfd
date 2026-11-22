const temaDugmesi = document.querySelector("#tema");

temaDugmesi.addEventListener("click", function () {
    document.body.classList.toggle("acik");

    if (document.body.classList.contains("acik")) {
        temaDugmesi.textContent = "Koyu moda geç";
    } else {
        temaDugmesi.textContent = "Aydınlık moda geç";
    }
});