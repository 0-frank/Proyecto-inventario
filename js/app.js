import { searchGames } from './api.js';
import { showGames } from './ui.js';

document.addEventListener("DOMContentLoaded", () => {
    //Cargar tema guardado
    const topicSave = localStorage.getItem("topic") || "dark";
    document.body.classList.add(topicSave);

    const btnTheme = document.getElementById("toggleTopic");
    if (btnTheme) {
        btnTheme.textContent = topicSave === "dark" ? "Modo oscuro" : "Modo claro";
    }
});

//Buscar juegos (API)
const btnSearch = document.getElementById("btnsearch");
const inputSearch = document.getElementById("search");

btnSearch.addEventListener("click", async () => {
    const text = inputSearch.value;

    if (text.trim() === "") return;

    const games = await searchGames(text);
    showGames(games);
});

//Cambiar tema
const btnTheme = document.getElementById("toggleTopic");

btnTheme.addEventListener("click", () => {
    if (document.body.classList.contains("dark")) {
        document.body.classList.replace("dark", "light");
        localStorage.setItem("topic", "light");
        btnTheme.textContent = "Modo claro";
    } else {
        document.body.classList.replace("light", "dark");
        localStorage.setItem("topic", "dark");
        btnTheme.textContent = "Modo oscuro";
    }
});
