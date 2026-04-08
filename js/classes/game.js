export class Game {
    constructor(id, name, image) {
        this.id = id;
        this.name = name;
        this.image = image;
    }

    showInf() {
        return `${this.name}`;
    }
}