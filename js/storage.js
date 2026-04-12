export function saveGame(game) {
    let inventory = getInventory();

    const exists = inventory.some(g => g.id === game.id);

    if (exists) {
        alert("Este juego ya está en tu inventario");
        return;
    }

    inventory.push(game);
    localStorage.setItem("inventory", JSON.stringify(inventory));

    alert("Añadido correctamente");
}



export function getInventory() {
    return JSON.parse(localStorage.getItem("inventory")) || [];
}

export function deleteGame(id) {
    let inventory = getInventory();
    inventory = inventory.filter(j => j.id !== id);
    localStorage.setItem("inventory", JSON.stringify(inventory));
}

export function toggleFavorite(id) {
    let inventory = getInventory();

    inventory = inventory.map(g => {
        if (g.id === id) {
            g.favorite = !g.favorite;
        }
        return g;
    });
    localStorage.setItem("inventory", JSON.stringify(inventory));
}
