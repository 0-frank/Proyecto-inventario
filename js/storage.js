export function saveGame(game) {
    let inventory = getInventory();
    inventory.push(game);
    localStorage.setItem("inventory", JSON.stringify(inventory));
    if (inventory.some(g => g.id === game.id)) {
        alert("Este juego ya esta en tu inventario");
        return;
    }
}

export function getInventory() {
    return JSON.parse(localStorage.getItem("inventory")) || [];
}

export function deleteGame(id) {
    let inventory = getInventory();
    inventory = inventory.filter(j => j.id !== id);
    localStorage.setItem("inventory", JSON.stringify(inventory));
}
