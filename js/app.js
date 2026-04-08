import { searchGames } from './api.js';
import { showGames } from './ui.js';

const btn = document.getElementById("btnsearch");

btn.addEventListener("click", async () => {
    const text = document.getElementById("search").value;

    if (text.trim() === "") return;

    const games = await searchGames(text);
    showGames(games);
})