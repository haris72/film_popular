import axios from "axios";

// De Netlify Function voegt de sleutel toe; de browser krijgt die nooit te zien.
async function tmdb(params) {
    const res = await axios.get("/.netlify/functions/tmdb", { params });
    return res.data;
}

// Haal populaire films op
export async function getPopularMovies() {
    const data = await tmdb({ type: "popular" });
    return data.results;
}

// Haal details van een film op
export async function getMovieDetails(id) {
    return tmdb({ type: "movie", id });
}

// Haal credits van een film op
export async function getMovieCredits(id) {
    return tmdb({ type: "credits", id });
}

// Haal details van een persoon (regisseur) op, inclusief bekende films
export async function getPersonDetails(personId) {
    return tmdb({ type: "person", id: personId });
}

// Laatste films (12 maanden) op hoogste score
export async function getLatestMoviesWithCriticScore(page = 1) {
    const data = await tmdb({ type: "discover", page });
    return data.results;
}
