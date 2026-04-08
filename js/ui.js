import { saveGame } from "./storage.js";

export function showGames(games) {
    const container = document.getElementById("results");
    container.innerHTML = "";

    games.forEach(game => {
        const div = document.createElement("div");

        div.innerHTML = `
            <h3>${game.name}</h3>
            <img src="${game.image}" width="200">
            <button>Guardar</button>
        `;

        const button = div.querySelector("button");
        button.addEventListener("click", () => {
            saveGame(game);
            alert("Juego guardado en inventario");
        });
        container.appendChild(div);
    });
}