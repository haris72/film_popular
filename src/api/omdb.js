import axios from "axios";

const API_KEY = "80fffbb1"; // Your OMDB API key

export async function getOmdbData(imdbId) {
    const res = await axios.get(
        `https://www.omdbapi.com/?i=${imdbId}&apikey=${API_KEY}`
    );
    return res.data;
}