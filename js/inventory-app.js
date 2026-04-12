import { showInventory } from './ui.js';

let modeFavorites = false;

document.addEventListener("DOMContentLoaded", () => {
    //Mostrar el inventario nada más cargar la página
    showInventory();


    const topicSave = localStorage.getItem("topic") || "dark";
    document.body.classList.add(topicSave);

    // 3. Lógica de búsqueda dentro del inventario
    const searchInventory = document.getElementById("searchInventory");
    searchInventory.addEventListener("input", (e) => {
        showInventory(e.target.value, modeFavorites);
    });

    //Filtros (Todos / Favoritos)
    const btnAll = document.getElementById("seeAll");
    const btnFav = document.getElementById("seeFavorites");

    btnAll.addEventListener("click", () => {
        modeFavorites = false;
        showInventory(searchInventory.value, false);
        updateButtons();
    });

    btnFav.addEventListener("click", () => {
        modeFavorites = true;
        showInventory(searchInventory.value, true);
        updateButtons();
    });

    function updateButtons() {
        btnAll.classList.toggle("active", !modeFavorites);
        btnFav.classList.toggle("active", modeFavorites);
    }
});
