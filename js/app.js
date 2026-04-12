import { searchGames } from './api.js';
import { showGames, showInventory } from './ui.js';

//  Estado global
let modeFavorites = false;

//  Cuando carga la página
document.addEventListener("DOMContentLoaded", () => {

    // Mostrar inventario inicial
    showInventory();

    //  Cargar tema guardado
    const topicSave = localStorage.getItem("topic") || "dark";
    document.body.classList.add(topicSave);

    const btnTheme = document.getElementById("toggleTopic");
    btnTheme.textContent = topicSave === "dark" ? " Modo oscuro" : " Modo claro";

    //  Buscar en inventario
    const searchInventory = document.getElementById("searchInventory");
    searchInventory.addEventListener("input", (e) => {
        showInventory(e.target.value, modeFavorites);
    });

    //  Botones de filtro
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

//  Buscar juegos (API)
const btnSearch = document.getElementById("btnsearch");

btnSearch.addEventListener("click", async () => {
    const text = document.getElementById("search").value;

    if (text.trim() === "") return;

    const games = await searchGames(text);
    showGames(games);
});

// Cambiar tema
const btnTheme = document.getElementById("toggleTopic");

btnTheme.addEventListener("click", () => {
    if (document.body.classList.contains("dark")) {
        document.body.classList.replace("dark", "light");
        localStorage.setItem("topic", "light");
        btnTheme.textContent = " Modo claro";
    } else {
        document.body.classList.replace("light", "dark");
        localStorage.setItem("topic", "dark");
        btnTheme.textContent = " Modo oscuro";
    }
});