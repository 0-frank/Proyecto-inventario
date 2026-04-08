export function saveGame(game) {
    let inventory = JSON.parse(localStorage.getItem("inventory")) || [];

    inventory.push(game);

    localStorage.setItem("inventory", JSON.stringify(inventory));
}