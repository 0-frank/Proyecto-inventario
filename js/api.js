import { API_KEY } from './config.js';

console.log(API_KEY);
export async function searchGames(name) {
    try {
        const res = await fetch(`https://api.rawg.io/api/games?key=${API_KEY}&search=${name}`);
        const data = await res.json();

        return data.results;
    } catch (error) {
        console.error("Error al buscar juegos", error);
        return [];
    }
}