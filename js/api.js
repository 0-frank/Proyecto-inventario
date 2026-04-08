import { API_KEY } from './config.js';
import { Game } from './classes/game.js';


export async function searchGames(name) {
    try {
        const res = await fetch(`https://api.rawg.io/api/games?key=${API_KEY}&search=${name}`);
        const data = await res.json();
        console.log(data.results);
        return data.results.map(game => new Game(
            game.id,
            game.name,
            game.background_image
        )
        );
    } catch (error) {
        console.error("Error al buscar juegos", error);
        return [];
    }
}