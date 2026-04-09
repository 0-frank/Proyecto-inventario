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