export class Game {
    constructor(id, name, image, favorite = false) {
        this.id = id;
        this.name = name;
        this.image = image;
        this.favorite = favorite;
    }

    toggleFavorito() {
        this.favorite = !this.favorite;
    }
}