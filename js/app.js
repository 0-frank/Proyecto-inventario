import { searchGames } from './api.js';
import { showGames, showInventory } from './ui.js';

const btn = document.getElementById("btnsearch");

btn.addEventListener("click", async () => {
    const text = document.getElementById("search").value;

    if (text.trim() === "") return;

    const games = await searchGames(text);
    showGames(games);
})

document.addEventListener("DOMContentLoaded", () => {
    showInventory();
})

const searchInventory = document.getElementById("searchInventory");

searchInventory.addEventListener("input", (e) => {
    showInventory(e.target.value);
})

const btnTopic = document.getElementById("toggleTopic");

document.addEventListener("DOMContentLoaded", () => {
    const topicSave = localStorage.getItem("topic") || "dark";
    document.body.classList.add(topicSave);


});

btnTopic.addEventListener("click", () => {
    if (document.body.classList.contains("dark")) {
        document.body.classList.replace("dark", "light");
        localStorage.setItem("topic", "light");
        btnTopic.textContent = "Modo oscuro";
    } else {
        document.body.classList.replace("light", "dark");
        localStorage.setItem("topic", "dark");
        btnTopic.textContent = "Modo claro";
    }
});