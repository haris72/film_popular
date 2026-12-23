import axios from "axios";

// De Netlify Function voegt de sleutel toe; de browser krijgt die nooit te zien.
export async function getOmdbData(imdbId) {
    const res = await axios.get("/.netlify/functions/omdb", { params: { i: imdbId } });
    return res.data;
}
