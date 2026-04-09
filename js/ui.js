import { saveGame, deleteGame, getInventory } from "./storage.js";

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
            showInventory();
        });
        container.appendChild(div);
    });
}

export function showInventory(filter = "") {
    const container = document.getElementById("inventory");
    container.innerHTML = "";

    let games = getInventory();

    games = games.filter(g =>
        g.name.toLowerCase().includes(filter.toLocaleLowerCase())
    );

    games.forEach(game => {
        const div = document.createElement("div");

        div.innerHTML = `
            <h4>${game.name}</h4>
            <img src="${game.image}" width="150">
            <button>Eliminar</button>
        `;
        div.querySelector("button").addEventListener("click", () => {
            deleteGame(game.id);
            showInventory(filter);
        });

        container.appendChild(div);
    });
}