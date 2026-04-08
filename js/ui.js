export function showGames(games) {
    const container = document.getElementById("results");
    container.innerHTML = "";

    games.forEach(game => {
        const div = document.createElement("div");

        div.innerHTML = `
            <h3>${game.name}</h3>
            <img src="${game.background_image}" width="200">
        `;
        container.appendChild(div);
    });
}